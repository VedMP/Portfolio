"use client";

/**
 * @file CopyEmailButton.tsx
 * @description Leaf client button for one-click email clipboard copy with
 * timer deduplication, unmount cleanup, and shared Toast feedback.
 */

import { useState, useRef, useEffect } from "react";
import { Copy, Check } from "lucide-react";
import { PERSONAL_INFO } from "@/core/data";
import { useToast } from "@/components/ui/Toast";

interface CopyEmailButtonProps {
  email?: string;
  label: string;
  copiedLabel?: string;
  ariaLabel?: string;
  copiedAriaLabel?: string;
  className: string;
  iconClassName: string;
  copiedIconClassName: string;
}

const COPIED_RESET_MS = 1800;

export default function CopyEmailButton({
  email = PERSONAL_INFO.email,
  label,
  copiedLabel = "Copied!",
  ariaLabel,
  copiedAriaLabel,
  className,
  iconClassName,
  copiedIconClassName,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
      setCopied(true);
      toast(`Copied ${email}`);
      timerRef.current = setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, COPIED_RESET_MS);
    } catch {
      toast("Could not copy email", "error");
    }
  };

  return (
    <button
      type="button"
      onClick={copyEmail}
      aria-label={copied ? copiedAriaLabel : ariaLabel}
      className={className}
    >
      {copied ? (
        <Check className={copiedIconClassName} aria-hidden="true" />
      ) : (
        <Copy className={iconClassName} aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
