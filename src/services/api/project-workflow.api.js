import api from "@/lib/axios";

export async function getWorkflowProjectsAPI() {
  const response = await api.get("/projects");
  return response.data;
}

export async function completeProjectAPI(projectId) {
  const response = await api.patch(`/projects/${projectId}/complete`);
  return response.data;
}
