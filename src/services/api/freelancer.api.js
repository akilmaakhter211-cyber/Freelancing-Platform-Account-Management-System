import api from "@/lib/axios";

export async function getFreelancersAPI(params = {}) {
  const query = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== "" && value !== undefined && value !== null
    )
  );
  const response = await api.get("/freelancers", { params: query });
  return response.data;
}
