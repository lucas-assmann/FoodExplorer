import { useEffect, useId, useRef } from "react";
import { Overlay, Dialog } from "./styles";
import { Button } from "../button";

// Modal de confirmação no lugar do window.confirm. Esc ou clique fora cancela;
// o foco vai para "Cancelar" ao abrir e volta para quem abriu ao fechar.
export function ConfirmDialog({ open, title, message, confirmLabel, onConfirm, onCancel, loading }) {
  const titleId = useId();
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cancelRef.current?.focus();

    function handleKey(event) {
      if (event.key === "Escape") onCancel();
    }

    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <Overlay onMouseDown={event => event.target === event.currentTarget && onCancel()}>
      <Dialog role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <h2 id={titleId}>{title}</h2>
        <p>{message}</p>

        <div className="actions">
          <button ref={cancelRef} type="button" className="cancel" onClick={onCancel}>
            Cancelar
          </button>
          <Button title={confirmLabel} onClick={onConfirm} loading={loading} />
        </div>
      </Dialog>
    </Overlay>
  );
}
