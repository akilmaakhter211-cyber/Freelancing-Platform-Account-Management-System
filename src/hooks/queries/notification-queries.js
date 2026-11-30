"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getNotificationsAPI,
  markAllNotificationsReadAPI,
  markNotificationReadAPI,
} from "@/services/api/notification.api";

export const notificationQueryKeys = {
  all: ["notifications"],
  list: (params) => ["notifications", "list", params],
  summary: () => ["notifications", "summary"],
};

export function useNotificationSummary(enabled = true) {
  return useQuery({
    queryKey: notificationQueryKeys.summary(),
    queryFn: () => getNotificationsAPI({ page: 1, limit: 1 }),
    enabled,
    retry: false,
    refetchInterval: 30000,
  });
}

export function useNotifications(params, enabled = true) {
  return useQuery({
    queryKey: notificationQueryKeys.list(params),
    queryFn: () => getNotificationsAPI(params),
    enabled,
    retry: false,
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markNotificationReadAPI,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: notificationQueryKeys.all,
      }),
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markAllNotificationsReadAPI,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: notificationQueryKeys.all,
      }),
  });
}
