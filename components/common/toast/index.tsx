"use client";

import { useEffect, useState } from "react";
import { toast } from "@/lib/toast"; // adjust path as needed

interface ToastProps {
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  duration?: number;
  width?: number;
}

interface ToastItem {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

export function Toast({
  position = "top-right",
  duration = 2000,
  width = 320,
}: ToastProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const unsubscribe = toast.subscribe(({ message, type }) => {
      const id = Date.now();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    });
    return unsubscribe;
  }, [duration]);

  const posClass = {
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
  }[position];

  return (
    <div
      className={`fixed z-50 ${posClass} flex flex-col gap-2`}
      style={{ width }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-2 animate-fade-down rounded-lg text-white shadow-md transition-all
            ${
              t.type === "success"
                ? "bg-green-600"
                : t.type === "error"
                ? "bg-red-600"
                : "bg-blue-600"
            }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
