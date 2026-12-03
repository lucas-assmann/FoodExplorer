import { api } from "../services/api";

const priceFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

// 25 -> "R$ 25,00"
export function formatPrice(value) {
  return priceFormatter.format(Number(value) || 0);
}

// Endereço público da foto de um prato, servida pela API em /files.
export function photoUrl(photo) {
  return `${api.defaults.baseURL}/files/${encodeURIComponent(photo)}`;
}
