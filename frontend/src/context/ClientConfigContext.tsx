import React, { useCallback, useState, useEffect } from "react";
import { client } from "../client/client.gen";
import { ClientConfigContext } from "./ClientConfigContext.context";

export interface ClientConfigContextType {
  jwt: string | null;
  setJwt: (jwt: string | null) => void;
  isConfigReady: boolean;
}

export const ClientConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [jwt, setJwtState] = useState<string | null>(sessionStorage.getItem("jwt"));
  const [isConfigReady, setIsConfigReady] = useState(false);

  const setJwt = useCallback((newJwt: string | null) => {
    setJwtState(newJwt);
    if (newJwt) {
      sessionStorage.setItem("jwt", newJwt);
    } else {
      sessionStorage.removeItem("jwt");
    }
    client.setConfig({
      baseUrl: import.meta.env.VITE_API_URL || "",
      headers: {
        Authorization: `Bearer ${newJwt}`
      }
    });
  }, []);

  useEffect(() => {
    client.setConfig({
      baseUrl: import.meta.env.VITE_API_URL || "",
      headers: {
        Authorization: `Bearer ${jwt}`
      }
    });
    setIsConfigReady(true);
  }, [jwt]);

  return <ClientConfigContext.Provider value={{ jwt, setJwt, isConfigReady }}>{children}</ClientConfigContext.Provider>;
};
