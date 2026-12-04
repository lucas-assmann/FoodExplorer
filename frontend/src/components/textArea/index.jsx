import { useId } from "react";
import { Container } from "./styles";

export function Textarea({ label, value, id, ...rest }) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  return (
    <Container>
      {label && <label htmlFor={textareaId}>{label}</label>}
      <textarea id={textareaId} value={value} {...rest} />
    </Container>
  );
}
