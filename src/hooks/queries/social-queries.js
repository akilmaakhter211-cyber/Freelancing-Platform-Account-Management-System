"use client";

import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { socialService } from "@/services/social.service";

export const socialQueryKeys = {
  feed: (params) => ["social-feed", params],
  suggestions: () => ["social-suggestions"],
  comments: (postId) => ["social-comments", postId],
};

function useInvalidateSocialFeed() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["social-feed"] }),
      queryClient.invalidateQueries({ queryKey: ["social-suggestions"] }),
    ]);
}

export function useSocialFeed(params) {
  return useInfiniteQuery({
    queryKey: socialQueryKeys.feed(params),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      socialService.getFeed({ ...params, page: pageParam }),
    getNextPageParam: (lastPage) => {
      const { page, pages } = lastPage?.pagination || {};
      return page && pages && page < pages ? page + 1 : undefined;
    },
    retry: false,
  });
}

export function useSocialSuggestions() {
  return useQuery({
    queryKey: socialQueryKeys.suggestions(),
    queryFn: socialService.getSuggestions,
    retry: false,
  });
}

export function usePostComments(postId, enabled = true) {
  return useQuery({
    queryKey: socialQueryKeys.comments(postId),
    queryFn: () => socialService.getComments(postId),
    enabled: Boolean(postId) && enabled,
    retry: false,
  });
}

export function useCreateSocialPost() {
  const invalidate = useInvalidateSocialFeed();
  return useMutation({
    mutationFn: socialService.createPost,
    onSuccess: invalidate,
  });
}

export function useUpdateSocialPost() {
  const invalidate = useInvalidateSocialFeed();
  return useMutation({
    mutationFn: socialService.updatePost,
    onSuccess: invalidate,
  });
}

export function useDeleteSocialPost() {
  const invalidate = useInvalidateSocialFeed();
  return useMutation({
    mutationFn: socialService.deletePost,
    onSuccess: invalidate,
  });
}

export function useSetPostLike() {
  const invalidate = useInvalidateSocialFeed();
  return useMutation({
    mutationFn: socialService.setLike,
    onSuccess: invalidate,
  });
}

export function useAddPostComment() {
  const queryClient = useQueryClient();
  const invalidate = useInvalidateSocialFeed();
  return useMutation({
    mutationFn: socialService.addComment,
    onSuccess: async (_result, { postId }) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: socialQueryKeys.comments(postId),
        }),
        invalidate(),
      ]);
    },
  });
}

export function useSetCommentReaction() {
  const queryClient = useQueryClient();
  const invalidate = useInvalidateSocialFeed();
  return useMutation({
    mutationFn: socialService.setCommentReaction,
    onSuccess: async (_result, { postId }) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: socialQueryKeys.comments(postId),
        }),
        invalidate(),
      ]);
    },
  });
}

export function useDeletePostComment() {
  const queryClient = useQueryClient();
  const invalidate = useInvalidateSocialFeed();
  return useMutation({
    mutationFn: socialService.deleteComment,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["social-comments"] }),
        invalidate(),
      ]);
    },
  });
}

export function useReportSocialPost() {
  const invalidate = useInvalidateSocialFeed();
  return useMutation({
    mutationFn: socialService.reportPost,
    onSuccess: invalidate,
  });
}

export function useSetUserFollow() {
  const invalidate = useInvalidateSocialFeed();
  return useMutation({
    mutationFn: socialService.setFollow,
    onSuccess: invalidate,
  });
}
