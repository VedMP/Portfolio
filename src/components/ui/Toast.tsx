"use client";

/**
 * @file Toast.tsx
 * @description Lightweight polite status toast notification provider for transient
 * UI feedback such as clipboard copy confirmation. Uses React 19 Context + use(),
 * per-toast scheduled timers, and VoiceOver repeat-announcement deduplication.
 */

import {
  use,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  createContext,
  type ReactNode,
} from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

type ToastVariant = "success" | "error" | "info";

interface ToastMessage {
  id: string;
  type: ToastVariant;
  message: string;
}

interface ToastContextType {
  toast: (message: string, type?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

const TOAST_DURATION_MS = 3000;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const counterRef = useRef(0);
  const lastMessageRef = useRef("");

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, type: ToastVariant = "success") => {
      counterRef.current += 1;
      const id =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `toast-${counterRef.current}`;

      // Toggle a trailing NBSP on identical consecutive messages so VoiceOver re-announces
      const announcedMessage =
        message === lastMessageRef.current ? `${message}\u00A0` : message;
      lastMessageRef.current = announcedMessage;

      setToasts((prev) => [...prev, { id, type, message: announcedMessage }]);

      const timer = setTimeout(() => {
        timersRef.current.delete(id);
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, TOAST_DURATION_MS);
      timersRef.current.set(id, timer);
    },
    []
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) {
        clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const contextValue = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext value={contextValue}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[120] flex flex-col gap-2 pointer-events-none max-w-sm w-[calc(100%-2.5rem)]"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-surface text-foreground shadow-xl border border-border-strong text-xs font-mono"
          >
            <div className="flex items-center gap-2">
              {t.type === "success" ? (
                <CheckCircle2
                  className="w-4 h-4 text-accent shrink-0"
                  aria-hidden="true"
                />
              ) : t.type === "error" ? (
                <AlertCircle
                  className="w-4 h-4 text-[var(--error)] shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Info
                  className="w-4 h-4 text-muted shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{t.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
              className="text-subtle hover:text-foreground p-0.5 cursor-pointer touch-manipulation"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext>
  );
}

export function useToast() {
  const context = use(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
