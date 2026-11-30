"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getPaymentDetailsAPI,
  getPaymentHistoryAPI,
} from "@/services/api/payment.api";

export const paymentQueryKeys = {
  history: (params) => ["payment-history", params],
  detail: (paymentId) => ["payment-detail", paymentId],
};

export function usePaymentHistory(params, enabled = true) {
  return useQuery({
    queryKey: paymentQueryKeys.history(params),
    queryFn: () => getPaymentHistoryAPI(params),
    enabled,
    retry: false,
  });
}

export function usePaymentDetails(paymentId) {
  return useQuery({
    queryKey: paymentQueryKeys.detail(paymentId),
    queryFn: () => getPaymentDetailsAPI(paymentId),
    enabled: Boolean(paymentId),
    retry: false,
  });
}
