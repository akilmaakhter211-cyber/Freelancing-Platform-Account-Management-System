import api from "@/lib/axios";

// Get All Projects
export const getProjectsAPI = async (params = {}) => {
  const response = await api.get("/projects", { params });
  const projects = response.data?.data?.projects;
  if (!Array.isArray(projects)) {
    throw new Error("Projects API returned an invalid response.");
  }
  return projects;
};

// Get Single Project
export const getProjectByIdAPI = async (id) => {
  const response = await api.get(`/projects/${id}`);
  const project = response.data?.data;
  if (!project || typeof project !== "object") {
    throw new Error("Project API returned an invalid response.");
  }
  return project;
};

// Create Project
export const createProjectAPI = async (data) => {
  const response = await api.post("/projects", data);
  return response.data;
};

// Update Project
export const updateProjectAPI = async ({ id, data }) => {
  const response = await api.patch(`/projects/${id}`, data);
  return response.data;
};

// Delete Project
export const deleteProjectAPI = async (id) => {
  const response = await api.delete(`/projects/${id}`);
  return response.data;
};