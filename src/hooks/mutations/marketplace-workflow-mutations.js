"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createHiringRequestAPI,
  updateHiringRequestAPI,
} from "@/services/api/hiring.api";
import {
  completeProjectAPI,
} from "@/services/api/project-workflow.api";
import {
  createProjectReviewAPI,
} from "@/services/api/review.api";
import {
  createServiceAPI,
  updateServiceAPI,
} from "@/services/api/service.api";
import marketplaceWorkflowKeys from "@/hooks/queries/marketplace-workflow-keys";
import freelancerKeys from "@/hooks/queries/freelancer-keys";

export function useCreateMarketplaceService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createServiceAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.services });
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.myServices });
    },
  });
}

export function useUpdateMarketplaceService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateServiceAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.services });
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.myServices });
    },
  });
}

export function useCreateHiringRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createHiringRequestAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.hiringRequests });
    },
  });
}

export function useUpdateHiringRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateHiringRequestAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.hiringRequests });
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.projects });
    },
  });
}

export function useCompleteWorkflowProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: completeProjectAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.hiringRequests });
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.projects });
    },
  });
}

export function useCreateProjectReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createProjectReviewAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.hiringRequests });
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.services });
      queryClient.invalidateQueries({ queryKey: ["service-reviews"] });
      queryClient.invalidateQueries({ queryKey: marketplaceWorkflowKeys.projects });
      queryClient.invalidateQueries({ queryKey: freelancerKeys.all });
    },
  });
}
