import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

// O interceptor é registrado aqui, junto com a instância, e não dentro de um
// componente: assim ele vale até para as requisições feitas no primeiro render.
let onUnauthorized = null;

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

api.interceptors.response.use(
  response => response,
  error => {
    const isLoginRequest = error.config?.url?.startsWith('/sessions');

    // Senha errada no login também responde 401, mas não é sessão expirada.
    if (error.response?.status === 401 && !isLoginRequest && onUnauthorized) {
      onUnauthorized();
    }

    return Promise.reject(error);
  }
);
