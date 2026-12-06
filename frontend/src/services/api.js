import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

// Aviso de servidor acordando: no plano gratuito do Render, a API dorme depois de
// um tempo sem uso e leva cerca de 1 minuto para responder de novo. Cada chamada
// que passa de SLOW_REQUEST_MS conta como lenta até terminar (com sucesso ou erro).
export const SLOW_REQUEST_MS = 3000;

const wakeListeners = new Set();
let slowRequests = 0;

function notifyWake() {
  const isWaking = slowRequests > 0;
  wakeListeners.forEach(listener => listener(isWaking));
}

export function subscribeServerWake(listener) {
  wakeListeners.add(listener);
  return () => wakeListeners.delete(listener);
}

function startTracking(config) {
  const tracking = { slow: false };
  tracking.timer = setTimeout(() => {
    tracking.slow = true;
    slowRequests += 1;
    notifyWake();
  }, SLOW_REQUEST_MS);
  config.wakeTracking = tracking;
  return config;
}

function finishTracking(config) {
  const tracking = config?.wakeTracking;
  if (!tracking || tracking.done) return;

  tracking.done = true;
  clearTimeout(tracking.timer);

  if (tracking.slow) {
    slowRequests -= 1;
    notifyWake();
  }
}

api.interceptors.request.use(startTracking);

api.interceptors.response.use(
  response => {
    finishTracking(response.config);
    return response;
  },
  error => {
    finishTracking(error.config);
    return Promise.reject(error);
  }
);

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
