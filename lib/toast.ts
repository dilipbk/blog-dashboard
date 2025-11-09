// toast.ts
type ToastType = "success" | "error" | "info";

interface ToastEvent {
  message: string;
  type: ToastType;
}

type ToastHandler = (toast: ToastEvent) => void;

let listeners: ToastHandler[] = [];

export const toast = {
  success: (message: string) => emit({ message, type: "success" }),
  error: (message: string) => emit({ message, type: "error" }),
  info: (message: string) => emit({ message, type: "info" }),
  subscribe: (listener: ToastHandler) => {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
};

function emit(toast: ToastEvent) {
  listeners.forEach((l) => l(toast));
}
