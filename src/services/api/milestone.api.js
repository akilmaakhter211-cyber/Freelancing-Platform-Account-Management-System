import api from "@/lib/axios";

export async function getProjectMilestonesAPI(projectId) {
  const response = await api.get(`/projects/${projectId}/milestones`);
  const data = response.data?.data;
  if (!data || !Array.isArray(data.milestones)) {
    throw new Error("Milestones API returned an invalid response.");
  }
  return data;
}

export async function proposeMilestonesAPI({ projectId, milestones }) {
  const response = await api.post(`/projects/${projectId}/milestones`, {
    milestones,
  });
  return response.data;
}

export async function reviewMilestonePlanAPI({ projectId, action, note }) {
  const response = await api.post(
    `/projects/${projectId}/milestones/${action}`,
    action === "request-changes" ? { note } : {}
  );
  return response.data;
}

export async function performMilestoneActionAPI({
  milestoneId,
  action,
  data = {},
}) {
  const response = await api.post(`/milestones/${milestoneId}/${action}`, data);
  return response.data;
}

export async function createMilestoneCheckoutAPI({ milestoneId }) {
  const response = await api.post(`/milestones/${milestoneId}/checkout`);
  return response.data?.data;
}
