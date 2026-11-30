"use client";

import { useQuery } from "@tanstack/react-query";
import freelancerService from "@/services/freelancer.service";
import freelancerKeys from "./freelancer-keys";

export function useFreelancers(params = {}) {
  return useQuery({
    queryKey: freelancerKeys.list(params),
    queryFn: () => freelancerService.getAll(params),
  });
}
