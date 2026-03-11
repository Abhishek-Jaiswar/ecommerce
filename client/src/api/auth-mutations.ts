import { useMutation } from "@tanstack/react-query";
import type { TUser } from "../lib/types";
import { useAuth } from "../hooks/use-auth";
import { api } from "../lib/axios";

export interface SigninInput {
  email: string;
  password: string;
}

export interface SignupInput {
  name: string;
  email: string;
  password: string;
  phoneNo: number;
}

export interface AuthResponse {
  token: string;
  user: TUser;
}

export function useSigninMutation() {
  const { setUser } = useAuth();

  return useMutation({
    mutationFn: async (input: SigninInput) => {
      const { data } = await api.post<AuthResponse>("/auth/login", input);
      return data;
    },
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      console.log(data.user);
      setUser(data.user);
    },
  });
}

export function useSignupMutation() {
  const { setUser } = useAuth();

  return useMutation({
    mutationFn: async (input: SignupInput) => {
      const { data } = await api.post<AuthResponse>("/auth/register", input);
      return data;
    },
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      setUser(data.user);
    },
  });
}

export function useLogoutMutation() {
  const { logout } = useAuth();

  return useMutation({
    mutationFn: async () => {
      await api.post("/auth/logout");
    },
    onSuccess: () => {
      logout();
    },
  });
}
