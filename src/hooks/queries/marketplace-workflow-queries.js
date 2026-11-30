"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getHiringRequestsAPI,
} from "@/services/api/hiring.api";
import {
  getMyServicesAPI,
  getServicesAPI,
} from "@/services/api/service.api";
import {
  getFreelancerReviewsAPI,
  getServiceReviewsAPI,
} from "@/services/api/review.api";
import {
  getWorkflowProjectsAPI,
} from "@/services/api/project-workflow.api";
import marketplaceWorkflowKeys from "./marketplace-workflow-keys";

export function useMarketplaceServices(params = {}, enabled = true) {
  return useQuery({
    queryKey: marketplaceWorkflowKeys.serviceList(params),
    queryFn: () => getServicesAPI(params),
    enabled,
  });
}

export function useMyServices(enabled = true) {
  return useQuery({
    queryKey: marketplaceWorkflowKeys.myServices,
    queryFn: getMyServicesAPI,
    enabled,
    retry: false,
  });
}

export function useHiringRequests(enabled = true) {
  return useQuery({
    queryKey: marketplaceWorkflowKeys.hiringRequests,
    queryFn: getHiringRequestsAPI,
    enabled,
    retry: false,
  });
}

export function useServiceReviews(serviceId) {
  return useQuery({
    queryKey: marketplaceWorkflowKeys.serviceReviews(serviceId),
    queryFn: () => getServiceReviewsAPI(serviceId),
    enabled: Boolean(serviceId),
  });
}

export function useFreelancerReviews(userId) {
  return useQuery({
    queryKey: marketplaceWorkflowKeys.freelancerReviews(userId),
    queryFn: () => getFreelancerReviewsAPI(userId),
    enabled: Boolean(userId),
  });
}

export function useWorkflowProjects(enabled = true) {
  return useQuery({
    queryKey: marketplaceWorkflowKeys.projects,
    queryFn: getWorkflowProjectsAPI,
    enabled,
    retry: false,
  });
}
