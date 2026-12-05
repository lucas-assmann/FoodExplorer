import { FiAlertCircle, FiCheckCircle, FiX } from "react-icons/fi";
import { List, Item } from "./styles";

export function ToastList({ toasts, onDismiss }) {
  return (
    <List>
      {toasts.map(({ id, type, message }) => (
        <Item key={id} $type={type} role={type === "error" ? "alert" : "status"}>
          {type === "error" ? <FiAlertCircle size={20} /> : <FiCheckCircle size={20} />}
          <span>{message}</span>
          <button type="button" onClick={() => onDismiss(id)} aria-label="Fechar aviso">
            <FiX size={18} />
          </button>
        </Item>
      ))}
    </List>
  );
}
