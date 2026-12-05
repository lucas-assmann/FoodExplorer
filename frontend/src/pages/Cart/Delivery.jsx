import { useState } from "react";
import { FiMapPin } from "react-icons/fi";

import { api } from "../../services/api";
import { useToast } from "../../hooks/toast";
import { getErrorMessage } from "../../utils/errors";
import { formatAddress, formatPhone, toProfileForm, toProfilePayload } from "../../utils/profile";

import { Button } from "../../components/button";
import { ProfileFields } from "../../components/profileFields";

import { DeliveryPanel } from "./deliveryStyles";

// Endereço de entrega no pagamento. Sem endereço no perfil, o formulário
// aparece aberto; ao salvar, o perfil é atualizado e o pagamento libera.
export function Delivery({ profile, onSaved, disabled }) {
  const toast = useToast();
  const hasAddress = Boolean(profile?.address);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(() => toProfileForm(profile));
  const [saving, setSaving] = useState(false);

  const open = editing || !hasAddress;

  function startEditing() {
    setForm(toProfileForm(profile));
    setEditing(true);
  }

  async function handleSave() {
    setSaving(true);

    try {
      // Mantém o nome e a data de nascimento; só o contato e o endereço vêm daqui.
      const payload = { ...toProfilePayload(form), birth_date: profile.birth_date, name: profile.name };
      const { data } = await api.put("/users/me", payload);

      if (!data.address) {
        toast.error("Preencha o endereço de entrega.");
        return;
      }

      onSaved(data);
      setEditing(false);
      toast.success("Endereço salvo.");
    } catch (err) {
      toast.error(getErrorMessage(err, "Não foi possível salvar o endereço."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <DeliveryPanel aria-labelledby="delivery-title">
      <h2 id="delivery-title"><FiMapPin aria-hidden="true" /> Entrega</h2>

      {!open && (
        <div className="current">
          <p className="address">{formatAddress(profile.address)}</p>
          {profile.phone && <p className="phone">{formatPhone(profile.phone)}</p>}
          <button type="button" className="change" onClick={startEditing} disabled={disabled}>
            Alterar
          </button>
        </div>
      )}

      {open && (
        <div className="editing">
          {!hasAddress && (
            <p className="hint">Para onde levamos o pedido? O endereço fica salvo no seu perfil.</p>
          )}
          <ProfileFields value={form} onChange={setForm} personal={false} />
          <div className="actions">
            <Button title="Salvar endereço" onClick={handleSave} loading={saving} disabled={disabled} />
            {hasAddress && (
              <button type="button" className="change" onClick={() => setEditing(false)} disabled={saving}>
                Cancelar
              </button>
            )}
          </div>
        </div>
      )}
    </DeliveryPanel>
  );
}
