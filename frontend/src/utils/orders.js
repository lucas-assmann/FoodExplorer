// Status do pedido, na ordem do fluxo, com o rótulo mostrado na tela.
export const ORDER_STATUS = [
  { value: "pendente", label: "Pendente" },
  { value: "preparando", label: "Preparando" },
  { value: "entregue", label: "Entregue" },
];

export function statusLabel(value) {
  return ORDER_STATUS.find(status => status.value === value)?.label ?? value;
}

// "#000004", como no Figma.
export function orderCode(id) {
  return `#${String(id).padStart(6, "0")}`;
}
