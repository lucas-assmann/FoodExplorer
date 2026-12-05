import { MdHexagon } from "react-icons/md";
import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { Container, Form } from "./styles";
import { useState } from "react";
import { useAuth } from "../../hooks/auth";
import { useToast } from "../../hooks/toast";
import { ButtonText } from "../../components/buttonText";
import { useNavigate } from "react-router-dom";

export function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { signIn } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  async function handleSignIn(event) {
    event.preventDefault();

    if (!email.trim() || !password) {
      return toast.error("Informe o e-mail e a senha.");
    }

    setLoading(true);
    const signedIn = await signIn({ email, password });

    // Se entrou, esta tela some; só volta o botão se o login falhou.
    if (!signedIn) {
      setLoading(false);
    }
  }

  return (
    <Container>
      <h1><MdHexagon />food explorer</h1>

      <Form onSubmit={handleSignIn} noValidate>
        <p>Faça Login</p>
        <Input
          type="email"
          placeholder="Exemplo: exemplo@exemplo.com.br"
          label="Email"
          autoComplete="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <Input
          type="password"
          placeholder="No mínimo 6 caracteres"
          label="Senha"
          autoComplete="current-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <Button type="submit" title="Entrar" loading={loading} />
        <ButtonText title="Criar uma conta" onClick={() => navigate("/register")} />
      </Form>
    </Container>
  );
}
