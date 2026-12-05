// "Rua, número - complemento, bairro, cidade/UF, CEP 00000-000":
// o texto guardado no pedido e mostrado no comprovante e no painel.
function formatAddress(address) {
  if (!address) return null;

  const { cep, street, number, complement, neighborhood, city, state } = address;
  const numberPart = complement ? `${number} - ${complement}` : number;

  return `${street}, ${numberPart}, ${neighborhood}, ${city}/${state}, CEP ${cep}`;
}

module.exports = { formatAddress };
