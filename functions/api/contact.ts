/**
 * @file contact.ts
 * @description Hardened Cloudflare Pages Edge Function for processing contact form submissions.
 * Routes to: /api/contact
 * Security Controls:
 * - Strict CORS origin allowlist (vedpatel.ca, www.vedpatel.ca, exact preview origin, loopback dev only)
 * - Fetch Metadata isolation (rejects Sec-Fetch-Site: cross-site without an allowed Origin)
 * - Byte-accurate 10 KB payload cap (enforced on Content-Length header and decoded UTF-8 bytes)
 * - Single-line CRLF/control-character stripping on all RFC 2822 header values (prevents header injection)
 * - Honeypot short-circuit before external verification or email dispatch
 * - Fail-closed secret & binding validation + Cloudflare Turnstile siteverify with hostname pinning
 * - Native Cloudflare Email Routing delivery via `cloudflare:email` (`env.CONTACT_EMAIL.send`)
 */

import { EmailMessage } from "cloudflare:email";

export interface SendEmailBinding {
  send(message: EmailMessage): Promise<void>;
}

export interface ContactEnv {
  CONTACT_EMAIL?: SendEmailBinding;
  TURNSTILE_SECRET_KEY?: string;
  CF_PAGES_URL?: string;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  honeypot?: unknown;
  turnstileToken?: unknown;
  "cf-turnstile-response"?: unknown;
}

interface TurnstileVerifyResponse {
  success?: boolean;
  hostname?: string;
  "error-codes"?: string[];
}

const MAX_BODY_BYTES = 10_240;
const FROM_ADDRESS = "contact@vedpatel.ca";
const TO_ADDRESS = "vedmpatel2005@gmail.com";

const PRODUCTION_ORIGINS = new Set([
  "https://vedpatel.ca",
  "https://www.vedpatel.ca",
]);
const PRODUCTION_HOSTNAMES = new Set(["vedpatel.ca", "www.vedpatel.ca"]);
const LOOPBACK_ORIGIN_PATTERN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const STRICT_EMAIL_PATTERN =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const TURNSTILE_TOKEN_PATTERN = /^[\x21-\x7E]{1,2048}$/;

function isLoopbackUrl(urlStr: string): boolean {
  try {
    const { hostname } = new URL(urlStr);
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

function getPreviewUrl(env?: ContactEnv): URL | null {
  const raw = env?.CF_PAGES_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (
      parsed.protocol === "https:" &&
      parsed.hostname.endsWith(".pages.dev")
    ) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

function getPagesDevRequestUrl(requestUrl: string): URL | null {
  try {
    const parsed = new URL(requestUrl);
    if (
      parsed.protocol === "https:" &&
      parsed.hostname.endsWith(".pages.dev")
    ) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

function isOriginAllowed(
  origin: string | null,
  requestUrl: string,
  env?: ContactEnv
): boolean {
  if (!origin) return true;
  if (PRODUCTION_ORIGINS.has(origin)) return true;

  const previewUrl = getPreviewUrl(env);
  if (previewUrl && origin === previewUrl.origin) return true;

  const pagesReqUrl = getPagesDevRequestUrl(requestUrl);
  if (pagesReqUrl && origin === pagesReqUrl.origin) return true;

  if (isLoopbackUrl(requestUrl) && LOOPBACK_ORIGIN_PATTERN.test(origin)) {
    return true;
  }

  return false;
}

function isTurnstileHostnameAllowed(
  hostname: unknown,
  requestUrl: string,
  env?: ContactEnv
): boolean {
  if (typeof hostname !== "string" || !hostname.trim()) return false;
  const normalized = hostname.trim().toLowerCase();

  if (PRODUCTION_HOSTNAMES.has(normalized)) return true;

  const previewUrl = getPreviewUrl(env);
  if (previewUrl && normalized === previewUrl.hostname.toLowerCase()) {
    return true;
  }

  const pagesReqUrl = getPagesDevRequestUrl(requestUrl);
  if (pagesReqUrl && normalized === pagesReqUrl.hostname.toLowerCase()) {
    return true;
  }

  // Cloudflare's official Turnstile dummy test secret returns hostname "example.com".
  // Allow loopback/dummy hostnames strictly when the function itself runs on loopback.
  if (
    isLoopbackUrl(requestUrl) &&
    (normalized === "localhost" ||
      normalized === "127.0.0.1" ||
      normalized === "example.com")
  ) {
    return true;
  }

  return false;
}

function stripHeaderValue(input: string): string {
  return input
    .replace(/[\r\n\x00-\x1F\x7F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeMultiLine(input: string): string {
  return input
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim();
}

function encodeRfc2047Subject(rawSubject: string): string {
  const clean = stripHeaderValue(rawSubject);
  if (/^[\x20-\x7E]+$/.test(clean) && clean.length <= 78) {
    return clean;
  }

  const encoder = new TextEncoder();
  const encodedWords: string[] = [];
  let currentChunk = "";
  let currentBytes = 0;

  for (const char of clean) {
    const charBytes = encoder.encode(char).byteLength;
    if (currentBytes + charBytes > 45 && currentChunk.length > 0) {
      const bytes = encoder.encode(currentChunk);
      let binary = "";
      for (const b of bytes) binary += String.fromCharCode(b);
      encodedWords.push(`=?UTF-8?B?${btoa(binary)}?=`);
      currentChunk = char;
      currentBytes = charBytes;
    } else {
      currentChunk += char;
      currentBytes += charBytes;
    }
  }

  if (currentChunk.length > 0) {
    const bytes = encoder.encode(currentChunk);
    let binary = "";
    for (const b of bytes) binary += String.fromCharCode(b);
    encodedWords.push(`=?UTF-8?B?${btoa(binary)}?=`);
  }

  return encodedWords.join("\r\n ");
}

function wrapBodyLines(text: string, maxLineLength = 900): string {
  const normalized = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const wrapped: string[] = [];

  for (const line of normalized.split("\n")) {
    if (line.length <= maxLineLength) {
      wrapped.push(line);
      continue;
    }
    let remaining = line;
    while (remaining.length > maxLineLength) {
      let splitIdx = remaining.lastIndexOf(" ", maxLineLength);
      if (splitIdx <= 0) splitIdx = maxLineLength;
      wrapped.push(remaining.slice(0, splitIdx));
      remaining = remaining.slice(splitIdx).trimStart();
    }
    if (remaining.length > 0) {
      wrapped.push(remaining);
    }
  }

  return wrapped.join("\r\n");
}

function buildRfc2822Message(params: {
  name: string;
  email: string;
  message: string;
  timestamp: string;
}): string {
  const safeFrom = stripHeaderValue(FROM_ADDRESS);
  const safeTo = stripHeaderValue(TO_ADDRESS);
  const safeReplyTo = stripHeaderValue(params.email);
  const safeName = stripHeaderValue(params.name);
  const safeDate = stripHeaderValue(new Date(params.timestamp).toUTCString());
  const safeMessageId = stripHeaderValue(`<${crypto.randomUUID()}@vedpatel.ca>`);
  const safeSubject = encodeRfc2047Subject(
    `[vedpatel.ca] New Inquiry from ${safeName}`
  );

  const plainTextBody = wrapBodyLines(
    [
      "New portfolio inquiry received via vedpatel.ca",
      "",
      `Name: ${safeName}`,
      `Email: ${safeReplyTo}`,
      `Received: ${params.timestamp}`,
      "",
      "Message:",
      params.message,
    ].join("\n")
  );

  const headerLines = [
    `From: ${safeFrom}`,
    `To: ${safeTo}`,
    `Reply-To: ${safeReplyTo}`,
    `Subject: ${safeSubject}`,
    `Date: ${safeDate}`,
    `Message-ID: ${safeMessageId}`,
    `MIME-Version: 1.0`,
    `Content-Type: text/plain; charset=UTF-8`,
  ];

  return `${headerLines.join("\r\n")}\r\n\r\n${plainTextBody}\r\n`;
}

function buildHeaders(
  origin: string | null,
  requestUrl: string,
  env?: ContactEnv
): HeadersInit {
  const headers: Record<string, string> = {
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store, max-age=0",
    Vary: "Origin, Sec-Fetch-Site",
  };

  if (origin && isOriginAllowed(origin, requestUrl, env)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Max-Age"] = "86400";
  }

  return headers;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  headers: HeadersInit
): Response {
  return new Response(JSON.stringify(body), { status, headers });
}

export async function onRequestOptions(context: {
  request: Request;
  env?: ContactEnv;
}): Promise<Response> {
  const origin = context.request.headers.get("origin");
  if (origin && !isOriginAllowed(origin, context.request.url, context.env)) {
    return new Response(null, {
      status: 403,
      headers: {
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store, max-age=0",
        Vary: "Origin, Sec-Fetch-Site",
      },
    });
  }

  return new Response(null, {
    status: 204,
    headers: buildHeaders(origin, context.request.url, context.env),
  });
}

export async function onRequestPost(context: {
  request: Request;
  env?: ContactEnv;
}): Promise<Response> {
  const { request, env } = context;
  const origin = request.headers.get("origin");
  const secFetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  const headers = buildHeaders(origin, request.url, env);

  // 1. Origin allowlist & Fetch Metadata resource isolation
  const originAllowed = isOriginAllowed(origin, request.url, env);
  if (
    (origin && !originAllowed) ||
    (secFetchSite === "cross-site" && (!origin || !originAllowed))
  ) {
    return jsonResponse(
      {
        success: false,
        code: "FORBIDDEN_ORIGIN",
        error: "Forbidden: Cross-origin request not permitted.",
      },
      403,
      headers
    );
  }

  // 2. Content-Type check
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse(
      {
        success: false,
        code: "INVALID_CONTENT_TYPE",
        error: "Invalid Content-Type. Expected application/json.",
      },
      400,
      headers
    );
  }

  // 3. Strict payload size check (10 KB cap on both Content-Length and actual UTF-8 bytes)
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    if (!/^\d+$/.test(contentLengthHeader.trim())) {
      return jsonResponse(
        {
          success: false,
          code: "INVALID_CONTENT_LENGTH",
          error: "Invalid Content-Length header.",
        },
        400,
        headers
      );
    }
    if (Number.parseInt(contentLengthHeader.trim(), 10) > MAX_BODY_BYTES) {
      return jsonResponse(
        {
          success: false,
          code: "PAYLOAD_TOO_LARGE",
          error: "Payload exceeds maximum permissible limit (10 KB).",
        },
        413,
        headers
      );
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return jsonResponse(
      {
        success: false,
        code: "INVALID_JSON",
        error: "Unable to read request body.",
      },
      400,
      headers
    );
  }

  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return jsonResponse(
      {
        success: false,
        code: "PAYLOAD_TOO_LARGE",
        error: "Payload exceeds maximum permissible limit (10 KB).",
      },
      413,
      headers
    );
  }

  // 4. Safe JSON parsing & plain-object check
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return jsonResponse(
      {
        success: false,
        code: "INVALID_JSON",
        error: "Unable to parse request body. Expected valid JSON.",
      },
      400,
      headers
    );
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return jsonResponse(
      {
        success: false,
        code: "INVALID_JSON",
        error: "Invalid request payload. Expected a JSON object.",
      },
      400,
      headers
    );
  }

  const rawBody = parsed as ContactPayload;

  // 5. Anti-spam honeypot short-circuit (before Turnstile & email binding calls)
  if (typeof rawBody.honeypot === "string" && rawBody.honeypot.trim() !== "") {
    return jsonResponse(
      {
        success: true,
        message: "Message received securely. Thank you for reaching out!",
      },
      200,
      headers
    );
  }

  // 6. Sanitize and validate all fields
  const name = stripHeaderValue(
    typeof rawBody.name === "string" ? rawBody.name : ""
  );
  const email = stripHeaderValue(
    typeof rawBody.email === "string" ? rawBody.email : ""
  );
  const message = sanitizeMultiLine(
    typeof rawBody.message === "string" ? rawBody.message : ""
  );
  const rawToken =
    typeof rawBody.turnstileToken === "string"
      ? rawBody.turnstileToken
      : typeof rawBody["cf-turnstile-response"] === "string"
        ? rawBody["cf-turnstile-response"]
        : "";
  const turnstileToken = rawToken.trim();

  if (!name || name.length < 2 || name.length > 100) {
    return jsonResponse(
      {
        success: false,
        code: "INVALID_NAME",
        error: "Please provide a valid name (2 to 100 characters).",
      },
      400,
      headers
    );
  }

  if (!email || email.length > 254 || !STRICT_EMAIL_PATTERN.test(email)) {
    return jsonResponse(
      {
        success: false,
        code: "INVALID_EMAIL",
        error: "Please provide a valid email address (max 254 characters).",
      },
      400,
      headers
    );
  }

  if (!message || message.length < 10 || message.length > 4000) {
    return jsonResponse(
      {
        success: false,
        code: "INVALID_MESSAGE",
        error: "Please provide a message with 10 to 4,000 characters.",
      },
      400,
      headers
    );
  }

  if (!turnstileToken || !TURNSTILE_TOKEN_PATTERN.test(turnstileToken)) {
    return jsonResponse(
      {
        success: false,
        code: "MISSING_TURNSTILE_TOKEN",
        error:
          "Security verification is required. Please complete the Cloudflare Turnstile check and try again.",
      },
      400,
      headers
    );
  }

  // 7. Fail-closed secret & send_email binding check
  const turnstileSecret = env?.TURNSTILE_SECRET_KEY?.trim();
  const emailBinding = env?.CONTACT_EMAIL;

  if (!turnstileSecret || !emailBinding || typeof emailBinding.send !== "function") {
    return jsonResponse(
      {
        success: false,
        code: "SERVICE_UNAVAILABLE",
        error:
          "Automated contact delivery is temporarily unavailable. Please use the pre-filled email button below.",
      },
      503,
      headers
    );
  }

  // 8. Cloudflare Turnstile server-side verification with hostname pinning
  const remoteIp = request.headers.get("cf-connecting-ip")?.trim();
  let verifyResult: TurnstileVerifyResponse;
  try {
    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(5000),
        body: JSON.stringify({
          secret: turnstileSecret,
          response: turnstileToken,
          ...(remoteIp ? { remoteip: remoteIp } : {}),
          idempotency_key: crypto.randomUUID(),
        }),
      }
    );

    if (!verifyRes.ok) {
      return jsonResponse(
        {
          success: false,
          code: "TURNSTILE_FAILED",
          error:
            "Security verification service could not be reached. Please retry or use the pre-filled email button below.",
        },
        403,
        headers
      );
    }

    verifyResult = (await verifyRes.json()) as TurnstileVerifyResponse;
  } catch {
    return jsonResponse(
      {
        success: false,
        code: "TURNSTILE_FAILED",
        error:
          "Security verification timed out. Please retry or use the pre-filled email button below.",
      },
      403,
      headers
    );
  }

  if (
    verifyResult.success !== true ||
    !isTurnstileHostnameAllowed(verifyResult.hostname, request.url, env)
  ) {
    return jsonResponse(
      {
        success: false,
        code: "TURNSTILE_FAILED",
        error:
          "Security verification failed or expired. Please complete the challenge again or use the pre-filled email button below.",
      },
      403,
      headers
    );
  }

  // 9. Build RFC 2822 message and dispatch via Cloudflare native send_email binding
  const timestamp = new Date().toISOString();
  const rawEmail = buildRfc2822Message({ name, email, message, timestamp });
  const emailMessage = new EmailMessage(FROM_ADDRESS, TO_ADDRESS, rawEmail);

  try {
    await emailBinding.send(emailMessage);
  } catch {
    return jsonResponse(
      {
        success: false,
        code: "DELIVERY_FAILED",
        error:
          "Email delivery service encountered an error. Please use the pre-filled email draft below so your note isn't lost.",
      },
      502,
      headers
    );
  }

  // 10. Verified delivery acknowledgement
  return jsonResponse(
    {
      success: true,
      message: "Message delivered to Ved Patel. Thank you for reaching out!",
      timestamp,
    },
    200,
    headers
  );
}
