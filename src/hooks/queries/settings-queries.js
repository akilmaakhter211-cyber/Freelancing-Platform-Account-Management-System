"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  changePasswordAPI,
  getMySettingsAPI,
  updateNotificationPreferencesAPI,
} from "@/services/api/settings.api";

export const settingsQueryKeys = {
  me: () => ["settings", "me"],
};

export function useMySettings() {
  return useQuery({
    queryKey: settingsQueryKeys.me(),
    queryFn: getMySettingsAPI,
    retry: false,
  });
}

export function useUpdateNotificationPreferences() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateNotificationPreferencesAPI,
    onSuccess: (response) => {
      queryClient.setQueryData(settingsQueryKeys.me(), (current) =>
        current
          ? {
              ...current,
              notifications:
                response?.notifications || current.notifications,
            }
          : current
      );
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: changePasswordAPI,
  });
}
