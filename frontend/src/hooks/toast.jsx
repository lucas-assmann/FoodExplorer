import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { ToastList } from "../components/toast";

const TOAST_DURATION_MS = 4000;

const ToastContext = createContext(null);

// Avisos que aparecem na própria tela, no lugar do alert() do navegador.
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback(id => {
    setToasts(current => current.filter(toast => toast.id !== id));
  }, []);

  const show = useCallback((type, message) => {
    const id = nextId.current++;

    setToasts(current => [...current, { id, type, message }]);
    setTimeout(() => dismiss(id), TOAST_DURATION_MS);
  }, [dismiss]);

  const toast = useMemo(() => ({
    success: message => show("success", message),
    error: message => show("error", message),
  }), [show]);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastList toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

function useToast() {
  return useContext(ToastContext);
}

export { ToastProvider, useToast };
