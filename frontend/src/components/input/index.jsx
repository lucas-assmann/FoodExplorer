import { useId } from "react";
import { Container } from "./styles";

export function Input({ icon: Icon, label, id, ...rest }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <Container>
      {label && <label htmlFor={inputId}>{label}</label>}
      <div className="input-wrapper">
        {Icon && <Icon size={20} aria-hidden="true" />}
        <input id={inputId} {...rest} />
      </div>
    </Container>
  );
}
