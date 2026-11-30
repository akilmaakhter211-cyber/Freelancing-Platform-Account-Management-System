"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authService } from "@/services/auth.service";
import { clearAccessToken, setAccessToken } from "@/lib/auth-token";

export function useSwitchRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (role) => {
      const response = await authService.switchRole(role);
      const accessToken = response?.data?.accessToken;
      if (!accessToken) {
        throw new Error("Role switch returned no access token.");
      }
      return response;
    },
    onSuccess: async (response) => {
      const accessToken = response.data.accessToken;

      setAccessToken(accessToken);
      await queryClient.invalidateQueries();
      toast.success(`Switched to ${response.data.user.role} mode`);
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Could not switch account mode."
      );
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      clearAccessToken();
      queryClient.clear();
      toast.success("You have been signed out");
      router.replace("/login");
    },
    onError: (error) => {
      clearAccessToken();
      queryClient.clear();
      toast.error(
        error.response?.data?.message ||
          "Could not reach the server. You were signed out locally; the server session may remain active."
      );
      router.replace("/login");
    },
  });
}
