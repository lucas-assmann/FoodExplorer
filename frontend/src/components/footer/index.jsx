import { Container, Main } from "./styles";
import { MdHexagon } from "react-icons/md";

export function Footer() {
  return (
    <Container>
      <Main>
        <span><MdHexagon aria-hidden="true" />food explorer</span>
        <p>© {new Date().getFullYear()} Food Explorer. Todos os direitos reservados.</p>
      </Main>
    </Container>
  );
}
