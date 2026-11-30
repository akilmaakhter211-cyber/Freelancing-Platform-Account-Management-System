"use client";

import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { communityService } from "@/services/community.service";

export const communityQueryKeys = {
  friendStatus: (userId) => ["friend-status", userId],
  friendRequests: (direction) => ["friend-requests", direction],
  friends: () => ["friends"],
  portfolio: (userId) => ["portfolio-projects", userId || "me"],
  conversations: () => ["conversations"],
  messages: (conversationId) => ["direct-messages", conversationId],
  members: (params) => ["community-members", params],
};

function invalidateConnections(queryClient) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: ["friend-status"] }),
    queryClient.invalidateQueries({ queryKey: ["friend-requests"] }),
    queryClient.invalidateQueries({ queryKey: ["friends"] }),
    queryClient.invalidateQueries({ queryKey: ["community-members"] }),
  ]);
}

export function useFriendStatus(userId, enabled = true) {
  return useQuery({
    queryKey: communityQueryKeys.friendStatus(userId),
    queryFn: () => communityService.getFriendStatus(userId),
    enabled: Boolean(userId) && enabled,
    retry: false,
  });
}

export function useSendFriendRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.sendFriendRequest,
    onSuccess: () => invalidateConnections(queryClient),
  });
}

export function useRespondFriendRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.respondFriendRequest,
    onSuccess: () => invalidateConnections(queryClient),
  });
}

export function useCancelFriendRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.cancelFriendRequest,
    onSuccess: () => invalidateConnections(queryClient),
  });
}

export function useRemoveFriend() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.removeFriend,
    onSuccess: () => invalidateConnections(queryClient),
  });
}

export function useFriendRequests(direction = "received") {
  return useQuery({
    queryKey: communityQueryKeys.friendRequests(direction),
    queryFn: () => communityService.getFriendRequests(direction),
    retry: false,
  });
}

export function useFriends(userId, enabled = true) {
  return useQuery({
    queryKey: [...communityQueryKeys.friends(), userId || "me"],
    queryFn: () => communityService.getFriends(userId),
    enabled,
    retry: false,
  });
}

export function useCommunityMembers(params) {
  return useInfiniteQuery({
    queryKey: communityQueryKeys.members(params),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      communityService.getCommunityMembers({
        ...params,
        page: pageParam,
      }),
    getNextPageParam: (lastPage) => {
      const { page, pages } = lastPage?.pagination || {};
      return page && pages && page < pages ? page + 1 : undefined;
    },
    retry: false,
  });
}

export function usePortfolioProjects(userId, enabled = true) {
  return useQuery({
    queryKey: communityQueryKeys.portfolio(userId),
    queryFn: () => communityService.getPortfolioProjects(userId),
    enabled,
    retry: false,
  });
}

export function useCreatePortfolioProject(userId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.createPortfolioProject,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: communityQueryKeys.portfolio(userId),
        }),
        queryClient.invalidateQueries({
          queryKey: communityQueryKeys.portfolio(undefined),
        }),
      ]),
  });
}

export function useUpdatePortfolioProject(userId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.updatePortfolioProject,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: communityQueryKeys.portfolio(userId),
      }),
  });
}

export function useDeletePortfolioProject(userId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.deletePortfolioProject,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: communityQueryKeys.portfolio(userId),
      }),
  });
}

export function useUploadProfileImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.uploadProfileImage,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["profiles"] }),
        queryClient.invalidateQueries({ queryKey: ["social-feed"] }),
      ]),
  });
}

export function useConversations() {
  return useQuery({
    queryKey: communityQueryKeys.conversations(),
    queryFn: communityService.getConversations,
    retry: false,
  });
}

export function useStartConversation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.startConversation,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: communityQueryKeys.conversations(),
      }),
  });
}

export function useConversationMessages(conversationId) {
  return useQuery({
    queryKey: communityQueryKeys.messages(conversationId),
    queryFn: () =>
      communityService.getConversationMessages(conversationId),
    enabled: Boolean(conversationId),
    retry: false,
    refetchInterval: 5000,
  });
}

export function useSendDirectMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.sendDirectMessage,
    onSuccess: (_data, { conversationId }) =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: communityQueryKeys.messages(conversationId),
        }),
        queryClient.invalidateQueries({
          queryKey: communityQueryKeys.conversations(),
        }),
      ]),
  });
}

export function useUpdateDirectMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.updateDirectMessage,
    onSuccess: (_data, { conversationId }) =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: communityQueryKeys.messages(conversationId),
        }),
        queryClient.invalidateQueries({
          queryKey: communityQueryKeys.conversations(),
        }),
      ]),
  });
}

export function useDeleteDirectMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: communityService.deleteDirectMessage,
    onSuccess: (_data, { conversationId }) =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: communityQueryKeys.messages(conversationId),
        }),
        queryClient.invalidateQueries({
          queryKey: communityQueryKeys.conversations(),
        }),
      ]),
  });
}
