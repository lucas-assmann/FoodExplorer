import { useEffect, useState } from "react";

import { api } from "../../services/api";
import { useAuth } from "../../hooks/auth";
import { useToast } from "../../hooks/toast";
import { getErrorMessage } from "../../utils/errors";
import { toProfileForm, toProfilePayload } from "../../utils/profile";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { BackButton } from "../../components/backButton";
import { PageContainer } from "../../components/pageContainer";
import { StatusMessage } from "../../components/statusMessage";
import { ProfileFields } from "../../components/profileFields";

import { Container, Title, Form } from "./styles";

// Meu perfil: nome, telefone, nascimento e endereço. E-mail e senha não mudam aqui.
export function Profile() {
  const { updateUser } = useAuth();
  const toast = useToast();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [profile, setProfile] = useState(() => toProfileForm(null));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let ignore = false;

    api.get("/users/me")
      .then(({ data }) => {
        if (ignore) return;
        setEmail(data.email);
        setName(data.name);
        setProfile(toProfileForm(data));
      })
      .catch(err => {
        if (!ignore) setError(getErrorMessage(err, "Não foi possível carregar o perfil."));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);

    try {
      const { data } = await api.put("/users/me", { name, ...toProfilePayload(profile) });
      setName(data.name);
      setProfile(toProfileForm(data));
      updateUser(data);
      toast.success("Perfil salvo.");
    } catch (err) {
      toast.error(getErrorMessage(err, "Não foi possível salvar o perfil."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Container>
      <Header />
      <PageContainer>
        <BackButton />
        <Title>Meu perfil</Title>

        {loading && <StatusMessage role="status">Carregando...</StatusMessage>}
        {!loading && error && <StatusMessage role="alert">{error}</StatusMessage>}

        {!loading && !error && (
          <Form onSubmit={handleSubmit} noValidate>
            <div className="account">
              <Input label="Nome" autoComplete="name" value={name} onChange={e => setName(e.target.value)} />
              <Input label="E-mail" value={email} readOnly disabled />
            </div>

            <ProfileFields value={profile} onChange={setProfile} legend="Contato e entrega" />

            <div className="actions">
              <Button type="submit" title="Salvar perfil" loading={saving} />
            </div>
          </Form>
        )}
      </PageContainer>
      <Footer />
    </Container>
  );
}
