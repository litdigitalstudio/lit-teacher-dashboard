// No unused imports
import { useClientConfig } from "../context/useClientConfig";

export function getStoredJwt() {
  return sessionStorage.getItem("jwt");
}

export function isAuthenticated() {
  return Boolean(getStoredJwt());
}

export function useAuth() {
  // Always call hooks at the top level
  const clientConfig = useClientConfig();
  const contextJwt = clientConfig?.jwt ?? null;
  const jwt = contextJwt ?? getStoredJwt();
  return {
    jwt,
    isAuthenticated: Boolean(jwt)
  };
}
