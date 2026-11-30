"use client";

import { useQuery } from "@tanstack/react-query";
import { profileService } from "@/services/profile.service";
import profileKeys from "./profile-keys";

export function useMyProfile() {
  return useQuery({
    queryKey: profileKeys.me(),
    queryFn: profileService.getMine,
    retry: false,
  });
}

export function usePublicProfile(userId, enabled = true) {
  return useQuery({
    queryKey: profileKeys.detail(userId),
    queryFn: () => profileService.getPublic(userId),
    enabled: Boolean(userId) && enabled,
  });
}
