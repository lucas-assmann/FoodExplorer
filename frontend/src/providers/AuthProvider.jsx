import { useEffect, useState } from "react";
import { api, setUnauthorizedHandler } from "../services/api";
import { getErrorMessage } from "../utils/errors";
import { AuthContext } from "../hooks/auth";
import { useToast } from "../hooks/toast";

const USER_KEY = "@foodexplorer:user";
const TOKEN_KEY = "@foodexplorer:token";

// Guarda só o que o front usa. Sessões antigas tinham o usuário inteiro, com o hash da senha.
function toSessionUser(user) {
  if (!user || typeof user !== "object") {
    return null;
  }

  const { id, name, role } = user;
  return { id, name, role };
}

function clearStoredSession() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(TOKEN_KEY);
  delete api.defaults.headers.common["Authorization"];
}

// Lida com a sessão salva antes do primeiro render, para que as primeiras
// requisições já saiam com o token e as rotas certas apareçam ao recarregar.
function loadStoredSession() {
  const token = localStorage.getItem(TOKEN_KEY);
  let user = null;

  try {
    user = toSessionUser(JSON.parse(localStorage.getItem(USER_KEY)));
  } catch {
    user = null;
  }

  if (!user || !token) {
    clearStoredSession();
    return {};
  }

  localStorage.setItem(USER_KEY, JSON.stringify(user));
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

  return { user, token };
}

function AuthProvider({ children }) {
  const [data, setData] = useState(loadStoredSession);
  const toast = useToast();

  async function signIn({ email, password }) {
    try {
      const response = await api.post("/sessions", { email, password });
      const { token } = response.data;
      const user = toSessionUser(response.data.user);

      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setData({ user, token });

      localStorage.setItem(USER_KEY, JSON.stringify(user));
      localStorage.setItem(TOKEN_KEY, token);
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível entrar. Tente de novo."));
      return false;
    }
  }

  // Depois de editar o perfil: o nome novo aparece no app sem novo login.
  function updateUser(user) {
    const sessionUser = toSessionUser(user);
    localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
    setData(current => ({ ...current, user: sessionUser }));
  }

  function signOut() {
    clearStoredSession();
    setData({});
  }

  // Token expirado ou inválido: a API responde 401 e a sessão é encerrada.
  useEffect(() => {
    setUnauthorizedHandler(signOut);

    return () => setUnauthorizedHandler(null);
  }, []);

  return (
    <AuthContext.Provider value={{ signIn, user: data.user, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthProvider };
