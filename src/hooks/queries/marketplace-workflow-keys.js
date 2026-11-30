const marketplaceWorkflowKeys = {
  services: ["marketplace-services"],
  serviceList: (params) => [...marketplaceWorkflowKeys.services, params],
  myServices: ["my-services"],
  hiringRequests: ["hiring-requests"],
  serviceReviews: (serviceId) => ["service-reviews", serviceId],
  freelancerReviews: (userId) => ["freelancer-reviews", userId],
  projects: ["projects"],
};

export default marketplaceWorkflowKeys;
