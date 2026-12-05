import { useState } from "react";
import { Button } from "../../components/button";
import { Container, Form } from "./styles";
import { Input } from "../../components/input";
import { ButtonText } from "../../components/buttonText";
import { MdHexagon } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import { useToast } from "../../hooks/toast";
import { getErrorMessage } from "../../utils/errors";
import { ProfileFields } from "../../components/profileFields";
import { EMPTY_PROFILE, toProfilePayload } from "../../utils/profile";

export function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const toast = useToast();

  async function handleSignUp(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      return toast.error("Preencha todos os campos.");
    }

    setLoading(true);

    try {
      await api.post("/users", { name, email, password, ...toProfilePayload(profile) });
      toast.success("Conta criada! Faça login para continuar.");
      navigate("/");
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível criar a conta. Tente de novo."));
      setLoading(false);
    }
  }

  return (
    <Container>
      <h1><MdHexagon />food explorer</h1>

      <Form onSubmit={handleSignUp} noValidate>
        <p>Crie sua conta</p>
        <Input
          type="text"
          placeholder="Exemplo: Maria da Silva"
          label="Seu nome"
          autoComplete="name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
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
          autoComplete="new-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {/* Opcional: dá para preencher agora ou depois, em "Meu perfil". */}
        <details className="optional">
          <summary>Dados de entrega <span>(opcional)</span></summary>
          <p className="hint">Se preferir, preencha depois em “Meu perfil” ou na hora de pagar.</p>
          <ProfileFields value={profile} onChange={setProfile} />
        </details>

        <Button type="submit" title="Criar conta" loading={loading} />
        <ButtonText title="Já tenho uma conta" onClick={() => navigate("/")} />
      </Form>
    </Container>
  );
}
