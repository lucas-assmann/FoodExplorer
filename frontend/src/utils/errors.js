// Mensagem para mostrar ao usuário a partir de um erro do Axios.
// A API sempre responde { status: "error", message } (contrato definido na Fase 2 da reformulação).
export function getErrorMessage(error, fallback) {
  const message = error?.response?.data?.message;

  if (message) {
    return message;
  }

  if (error?.request && !error?.response) {
    return "Não foi possível conectar ao servidor.";
  }

  return fallback;
}
