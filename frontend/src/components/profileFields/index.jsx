import { Input } from "../input";
import { formatPhone } from "../../utils/profile";
import { Fieldset, Grid } from "./styles";

// Campos do perfil. `value` segue o formato de utils/profile (toProfileForm).
// `phone`, `birth` e `address` escolhem quais grupos aparecem.
export function ProfileFields({ value, onChange, phone = true, birth = true, address: showAddress = true, legend }) {
  const setField = (key, fieldValue) => onChange({ ...value, [key]: fieldValue });
  const setAddress = (key, fieldValue) =>
    onChange({ ...value, address: { ...value.address, [key]: fieldValue } });

  const address = value.address;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <Fieldset>
      {legend && <legend>{legend}</legend>}

      <Grid>
        {phone && (
          <div className="span-2">
            <Input
              label="Telefone (com DDD)"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(11) 91234-5678"
              value={value.phone}
              onChange={e => setField("phone", formatPhone(e.target.value))}
            />
          </div>
        )}

        {birth && (
          <div className="span-2">
            <Input
              label="Data de nascimento"
              type="date"
              autoComplete="bday"
              max={today}
              value={value.birth_date}
              onChange={e => setField("birth_date", e.target.value)}
            />
          </div>
        )}

        {showAddress && (
          <>
            <div className="span-2">
              <Input
                label="CEP"
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="00000-000"
                maxLength={9}
                value={address.cep}
                onChange={e => setAddress("cep", e.target.value)}
              />
            </div>
            <div className="span-3">
              <Input
                label="Rua"
                autoComplete="address-line1"
                value={address.street}
                onChange={e => setAddress("street", e.target.value)}
              />
            </div>
            <div className="span-1">
              <Input
                label="Número"
                maxLength={10}
                value={address.number}
                onChange={e => setAddress("number", e.target.value)}
              />
            </div>
            <div className="span-2">
              <Input
                label="Complemento"
                autoComplete="address-line2"
                placeholder="Opcional"
                value={address.complement}
                onChange={e => setAddress("complement", e.target.value)}
              />
            </div>
            <div className="span-2">
              <Input
                label="Bairro"
                value={address.neighborhood}
                onChange={e => setAddress("neighborhood", e.target.value)}
              />
            </div>
            <div className="span-3">
              <Input
                label="Cidade"
                autoComplete="address-level2"
                value={address.city}
                onChange={e => setAddress("city", e.target.value)}
              />
            </div>
            <div className="span-1">
              <Input
                label="UF"
                autoComplete="address-level1"
                placeholder="SP"
                maxLength={2}
                value={address.state}
                onChange={e => setAddress("state", e.target.value.toUpperCase())}
              />
            </div>
          </>
        )}
      </Grid>
    </Fieldset>
  );
}
