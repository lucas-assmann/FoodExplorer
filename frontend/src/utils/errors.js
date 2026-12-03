// Mensagem para mostrar ao usuário a partir de um erro do Axios.
// A API sempre responde { status: "error", message } (ver docs/evolucao/fase-2-bugs-back.md).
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
