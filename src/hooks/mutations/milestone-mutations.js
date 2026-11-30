"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createMilestoneCheckoutAPI,
  performMilestoneActionAPI,
  proposeMilestonesAPI,
  reviewMilestonePlanAPI,
} from "@/services/api/milestone.api";
import { milestoneQueryKeys } from "@/hooks/queries/milestone-queries";
import marketplaceWorkflowKeys from "@/hooks/queries/marketplace-workflow-keys";

function useMilestoneMutation(mutationFn) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: (_result, variables) => {
      const projectId = variables.projectId || variables.milestoneProjectId;
      if (projectId) {
        queryClient.invalidateQueries({
          queryKey: milestoneQueryKeys.project(projectId),
        });
      } else {
        queryClient.invalidateQueries({
          queryKey: ["project-milestones"],
        });
      }
      queryClient.invalidateQueries({
        queryKey: marketplaceWorkflowKeys.projects,
      });
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });
}

export function useProposeMilestones() {
  return useMilestoneMutation(proposeMilestonesAPI);
}

export function useReviewMilestonePlan() {
  return useMilestoneMutation(reviewMilestonePlanAPI);
}

export function useMilestoneAction() {
  return useMilestoneMutation(performMilestoneActionAPI);
}

export function useMilestoneCheckout() {
  return useMilestoneMutation(createMilestoneCheckoutAPI);
}
