import { createContext } from "react";
import type { ClientConfigContextType } from "./ClientConfigContext";

export const ClientConfigContext = createContext<ClientConfigContextType | undefined>(undefined);
