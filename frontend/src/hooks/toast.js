import { createContext, useContext } from "react";

// O ToastProvider (em src/providers) preenche este contexto.
const ToastContext = createContext(null);

function useToast() {
  return useContext(ToastContext);
}

export { ToastContext, useToast };
