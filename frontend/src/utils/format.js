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

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

// O SQLite grava "2026-12-04 21:30:00" em UTC -> "04/12/2026, 18:30" no fuso do navegador.
export function formatDateTime(value) {
  const date = new Date(`${String(value).replace(" ", "T")}Z`);
  return Number.isNaN(date.getTime()) ? "" : dateFormatter.format(date);
}
