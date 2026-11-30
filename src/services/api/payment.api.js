import api from "@/lib/axios";

export async function getPaymentHistoryAPI(params) {
  const response = await api.get("/payments", { params });
  const data = response.data?.data;
  if (
    !data ||
    !Array.isArray(data.payments) ||
    !Array.isArray(data.totals)
  ) {
    throw new Error("Payment history API returned an invalid response.");
  }
  return data;
}

export async function getPaymentDetailsAPI(paymentId) {
  const response = await api.get(`/payments/${encodeURIComponent(paymentId)}`);
  const data = response.data?.data;
  if (!data?.payment) {
    throw new Error("Payment details API returned an invalid response.");
  }
  return data.payment;
}
