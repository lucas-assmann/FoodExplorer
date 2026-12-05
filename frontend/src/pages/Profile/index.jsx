import { useEffect, useState } from "react";
import { FiMapPin, FiUser } from "react-icons/fi";

import { api } from "../../services/api";
import { useAuth } from "../../hooks/auth";
import { useToast } from "../../hooks/toast";
import { getErrorMessage } from "../../utils/errors";
import { formatAddress, toProfileForm, toProfilePayload } from "../../utils/profile";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { BackButton } from "../../components/backButton";
import { PageContainer } from "../../components/pageContainer";
import { StatusMessage } from "../../components/statusMessage";
import { ProfileFields } from "../../components/profileFields";

import { Container, Layout, Identity, Panel, Actions } from "./styles";

// Iniciais para o avatar: "Maria da Silva" → "MS".
function initials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0]?.[0] ?? "";
  return letters.toUpperCase();
}

// Meu perfil: nome, telefone, nascimento e endereço. E-mail e senha não mudam aqui.
export function Profile() {
  const { updateUser } = useAuth();
  const toast = useToast();

  const [saved, setSaved] = useState(null);
  const [name, setName] = useState("");
  const [profile, setProfile] = useState(() => toProfileForm(null));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  function fill(data) {
    setSaved(data);
    setName(data.name);
    setProfile(toProfileForm(data));
  }

  useEffect(() => {
    let ignore = false;

    api.get("/users/me")
      .then(({ data }) => {
        if (!ignore) fill(data);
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
      fill(data);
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

        {loading && <StatusMessage role="status">Carregando...</StatusMessage>}
        {!loading && error && <StatusMessage role="alert">{error}</StatusMessage>}

        {!loading && !error && saved && (
          <Layout onSubmit={handleSubmit} noValidate>
            <Identity>
              <span className="avatar" aria-hidden="true">{initials(saved.name)}</span>
              <div>
                <h1>{saved.name}</h1>
                <p className="email">{saved.email}</p>
                <p className="delivery">
                  <FiMapPin aria-hidden="true" />
                  {saved.address ? formatAddress(saved.address) : "Sem endereço de entrega"}
                </p>
              </div>
            </Identity>

            <Panel aria-labelledby="personal-title">
              <header>
                <h2 id="personal-title"><FiUser aria-hidden="true" /> Dados pessoais</h2>
                <p>O e-mail é o seu login e não muda por aqui.</p>
              </header>
              <div className="name">
                <Input label="Nome" autoComplete="name" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <ProfileFields value={profile} onChange={setProfile} address={false} />
            </Panel>

            <Panel aria-labelledby="address-title">
              <header>
                <h2 id="address-title"><FiMapPin aria-hidden="true" /> Endereço de entrega</h2>
                <p>Usado em todos os pedidos. Cada pedido guarda o endereço do dia em que foi feito.</p>
              </header>
              <ProfileFields value={profile} onChange={setProfile} phone={false} birth={false} />
            </Panel>

            <Actions>
              <Button type="submit" title="Salvar alterações" loading={saving} />
            </Actions>
          </Layout>
        )}
      </PageContainer>
      <Footer />
    </Container>
  );
}
