import { FiPlus, FiX } from "react-icons/fi";
import { Container } from "./styles";

// `isNew` é o campo de adicionar; os demais itens só exibem o ingrediente
// (texto comum, sem campo focável) com o botão de remover.
// As props extras (placeholder, onChange...) vão só para o <input>.
export function IngredientsItem({ isNew, value, onClick, onRemove, ...rest }) {
  return (
    <Container $isNew={isNew}>
      {isNew ? (
        <input
          type="text"
          value={value}
          size={Math.min(Math.max((value || rest.placeholder || "").length, 6), 24)}
          {...rest}
        />
      ) : (
        <span className="label">{value}</span>
      )}

      <button
        onClick={isNew ? onClick : onRemove}
        type="button"
        className={isNew ? "button-add" : "button-delete"}
        aria-label={isNew ? "Adicionar ingrediente" : `Remover ${value}`}
      >
        {isNew ? <FiPlus /> : <FiX />}
      </button>
    </Container>
  );
}
