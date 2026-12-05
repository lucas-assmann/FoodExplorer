const listFormat = new Intl.ListFormat("pt-BR", { style: "long", type: "conjunction" });

// Frases do aviso mostrado quando o carrinho muda ao ser conferido com o back.
export function describeCartChanges({ removed, repriced }) {
  const messages = [];

  if (removed.length === 1) {
    messages.push(`${removed[0]} saiu do cardápio e não está mais no seu pedido.`);
  } else if (removed.length > 1) {
    messages.push(`${listFormat.format(removed)} saíram do cardápio e não estão mais no seu pedido.`);
  }

  if (repriced.length === 1) {
    messages.push(`O preço de ${repriced[0]} mudou. O total já mostra o valor novo.`);
  } else if (repriced.length > 1) {
    messages.push(`Os preços de ${listFormat.format(repriced)} mudaram. O total já mostra os valores novos.`);
  }

  return messages;
}
