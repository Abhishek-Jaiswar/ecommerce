import { createContext } from "react";
import type { TUser } from "../lib/types";

export interface AuthContextType {
  user: TUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setUser: (user: TUser | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
