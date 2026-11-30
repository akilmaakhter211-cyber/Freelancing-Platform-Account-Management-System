"use client";

import { useQuery } from "@tanstack/react-query";
import { getProjectMilestonesAPI } from "@/services/api/milestone.api";

export const milestoneQueryKeys = {
  project: (projectId) => ["project-milestones", projectId],
};

export function useProjectMilestones(projectId, waitForPaymentConfirmation = false) {
  return useQuery({
    queryKey: milestoneQueryKeys.project(projectId),
    queryFn: () => getProjectMilestonesAPI(projectId),
    enabled: Boolean(projectId),
    retry: false,
    refetchInterval: (query) => {
      const awaitingWebhook = query.state.data?.milestones.some(
        (milestone) => milestone.paymentStatus === "checkout_pending"
      );
      return waitForPaymentConfirmation && awaitingWebhook ? 2500 : false;
    },
  });
}
