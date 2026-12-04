import { createContext, useContext } from "react";

// O AuthProvider (em src/providers) preenche este contexto.
const AuthContext = createContext({});

function useAuth() {
  const context = useContext(AuthContext);
  return context;
}

export { AuthContext, useAuth };
