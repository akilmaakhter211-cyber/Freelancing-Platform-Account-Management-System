import api from "@/lib/axios";

export async function getServiceReviewsAPI(serviceId) {
  const response = await api.get(`/reviews/services/${serviceId}`);
  return response.data;
}

export async function getFreelancerReviewsAPI(userId) {
  const response = await api.get(`/reviews/freelancers/${userId}`);
  return response.data;
}

export async function createProjectReviewAPI({ projectId, data }) {
  const response = await api.post(`/reviews/projects/${projectId}`, data);
  return response.data;
}
