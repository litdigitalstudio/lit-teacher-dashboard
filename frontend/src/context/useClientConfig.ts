import { useContext } from "react";
import { ClientConfigContext } from "./ClientConfigContext.context";

export function useClientConfig() {
  const ctx = useContext(ClientConfigContext);
  if (!ctx) throw new Error("useClientConfig must be used within a ClientConfigProvider");
  return ctx;
}
