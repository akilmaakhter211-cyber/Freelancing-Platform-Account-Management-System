import {
  getProjectsAPI,
  getProjectByIdAPI,
  createProjectAPI,
  updateProjectAPI,
  deleteProjectAPI,
} from "@/services/api/project.api";

const projectService = {
  getAll: (params) => getProjectsAPI(params),

  getById: (id) => getProjectByIdAPI(id),

  create: (data) => createProjectAPI(data),

  update: ({ id, data }) => updateProjectAPI({ id, data }),

  delete: (id) => deleteProjectAPI(id),
};

export default projectService;