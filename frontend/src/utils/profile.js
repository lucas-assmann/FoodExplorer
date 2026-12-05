// Formulário do perfil (telefone, nascimento e endereço) ↔ formato da API.

export const EMPTY_ADDRESS = {
  cep: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
};

export const EMPTY_PROFILE = { phone: "", birth_date: "", address: EMPTY_ADDRESS };

// (11) 91234-5678 ou (11) 3333-4444, aplicada enquanto a pessoa digita.
export function formatPhone(value = "") {
  const digits = String(value).replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  const split = rest.length > 8 ? 5 : 4;

  if (rest.length <= split) return `(${ddd}) ${rest}`;
  return `(${ddd}) ${rest.slice(0, split)}-${rest.slice(split)}`;
}

// Perfil da API → valores do formulário (nada de null nos inputs).
export function toProfileForm(profile) {
  return {
    phone: formatPhone(profile?.phone ?? ""),
    birth_date: profile?.birth_date ?? "",
    address: { ...EMPTY_ADDRESS, ...(profile?.address ?? {}), complement: profile?.address?.complement ?? "" },
  };
}

// Formulário → corpo da API. Campos vazios viram null; o back valida o resto.
export function toProfilePayload(form) {
  const addressFilled = Object.values(form.address).some(value => value.trim() !== "");

  return {
    phone: form.phone.trim() || null,
    birth_date: form.birth_date || null,
    address: addressFilled ? form.address : null,
  };
}

// "Rua, número - complemento, bairro, cidade/UF, CEP ..." (o mesmo texto do back).
export function formatAddress(address) {
  if (!address) return "";
  const { cep, street, number, complement, neighborhood, city, state } = address;
  const numberPart = complement ? `${number} - ${complement}` : number;
  return `${street}, ${numberPart}, ${neighborhood}, ${city}/${state}, CEP ${cep}`;
}

// Hoje é o aniversário? birth_date vem como AAAA-MM-DD.
export function isBirthday(birthDate, today = new Date()) {
  if (!birthDate) return false;
  const [, month, day] = birthDate.split("-").map(Number);
  return today.getMonth() + 1 === month && today.getDate() === day;
}
