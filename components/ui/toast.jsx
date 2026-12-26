"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

const ToastContext = createContext({
  toast: () => {},
});

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);

  const remove = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    ({ title, description = "", variant = "success" }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setItems((prev) => [...prev, { id, title, description, variant }]);
      setTimeout(() => remove(id), 4000);
    },
    [remove]
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0">
        {items.map((item) => {
          const isError = item.variant === "error";
          return (
            <div
              key={item.id}
              role="status"
              className={`flex items-start gap-3 rounded-lg border p-3.5 shadow-md ${
                isError
                  ? "border-[#FEE2E2] bg-white text-[#DC2626]"
                  : "border-[#DCFCE7] bg-white text-[#0F1F1A]"
              }`}
            >
              {isError ? (
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#DC2626]" />
              ) : (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#16A34A]" />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{item.title}</p>
                {item.description ? (
                  <p className="mt-0.5 text-xs text-[#4B5E58]">
                    {item.description}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => remove(item.id)}
                className="text-[#7A8E87] hover:text-[#0F1F1A]"
                aria-label="Dismiss notification"
              >
                <X className="size-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
