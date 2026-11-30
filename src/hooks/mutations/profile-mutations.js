"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { profileService } from "@/services/profile.service";
import profileKeys from "@/hooks/queries/profile-keys";

export function useUpdateMyProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: profileService.updateMine,
    onSuccess: (response) => {
      queryClient.setQueryData(profileKeys.me(), (current) => ({
        ...current,
        ...response,
        data: {
          ...current?.data,
          profile: response.data.profile,
        },
      }));
    },
  });
}
