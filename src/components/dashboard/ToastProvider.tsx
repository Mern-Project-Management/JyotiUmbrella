"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, Loader2, X } from "lucide-react";

type ToastType = "success" | "error" | "warning" | "info" | "loading";

interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
}

interface ToastContextValue {
  success: (description?: string, title?: string) => string;
  error: (description?: string, title?: string) => string;
  warning: (description?: string, title?: string) => string;
  info: (description?: string, title?: string) => string;
  loading: (description?: string, title?: string) => string;
  dismiss: (id?: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      success: () => "",
      error: () => "",
      warning: () => "",
      info: () => "",
      loading: () => "",
      dismiss: () => {},
    };
  }
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id?: string) => {
    if (!id) {
      setToasts([]);
      return;
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (type: ToastType, title: string, description?: string, duration = 3500) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
      if (type !== "loading" && duration > 0) {
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
        }, duration);
      }
      return id;
    },
    []
  );

  const value: ToastContextValue = {
    success: (desc = "Record has been saved successfully.", title = "Successfully Saved") =>
      push("success", title, desc),
    error: (desc = "An unexpected error occurred.", title = "Something Went Wrong") =>
      push("error", title, desc, 5000),
    warning: (desc = "Please review your input.", title = "Attention Required") =>
      push("warning", title, desc, 4500),
    info: (desc = "", title = "Information") => push("info", title, desc),
    loading: (desc = "Processing your request...", title = "Please Wait") =>
      push("loading", title, desc, 0),
    dismiss,
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-[calc(100vw-2rem)] sm:w-80 pointer-events-none"
      >
        {toasts.map((t) => {
          const styles = {
            success: "border-emerald-200 bg-white dark:bg-zinc-900 dark:border-emerald-800/60",
            error: "border-rose-200 bg-white dark:bg-zinc-900 dark:border-rose-800/60",
            warning: "border-amber-200 bg-white dark:bg-zinc-900 dark:border-amber-800/60",
            info: "border-blue-200 bg-white dark:bg-zinc-900 dark:border-blue-800/60",
            loading: "border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-700",
          }[t.type];

          const Icon = {
            success: <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />,
            error: <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />,
            warning: <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />,
            info: <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />,
            loading: <Loader2 className="w-4 h-4 text-[#ed2690] animate-spin shrink-0 mt-0.5" />,
          }[t.type];

          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-xl border shadow-lg transition-all duration-200 animate-in fade-in slide-in-from-top-2 ${styles}`}
            >
              {Icon}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{t.title}</p>
                {t.description && (
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-snug">
                    {t.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                className="p-0.5 rounded text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                aria-label="Close notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
