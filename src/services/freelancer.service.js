import { getFreelancersAPI } from "@/services/api/freelancer.api";

const freelancerService = {
  getAll: (params) => getFreelancersAPI(params),
};

export default freelancerService;
