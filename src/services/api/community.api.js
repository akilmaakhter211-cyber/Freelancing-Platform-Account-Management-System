import api from "@/lib/axios";

export async function uploadProfileImageAPI({ kind, file }) {
  const formData = new FormData();
  formData.set("image", file);
  const response = await api.post(`/profiles/me/images/${kind}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data?.data;
}

export async function getFriendStatusAPI(userId) {
  const response = await api.get(`/friends/status/${userId}`);
  return response.data?.data;
}

export async function sendFriendRequestAPI(userId) {
  const response = await api.post(`/friends/${userId}/request`);
  return response.data?.data;
}

export async function respondFriendRequestAPI({ requestId, action }) {
  const response = await api.patch(`/friends/requests/${requestId}`, { action });
  return response.data?.data;
}

export async function cancelFriendRequestAPI(requestId) {
  const response = await api.delete(`/friends/requests/${requestId}`);
  return response.data;
}

export async function removeFriendAPI(userId) {
  const response = await api.delete(`/friends/${userId}`);
  return response.data;
}

export async function getFriendRequestsAPI(direction = "received") {
  const response = await api.get("/friends/requests", {
    params: { direction },
  });
  return response.data?.data;
}

export async function getFriendsAPI(userId) {
  const response = await api.get("/friends", {
    params: userId ? { userId } : {},
  });
  return response.data?.data;
}

export async function getCommunityMembersAPI(params) {
  const response = await api.get("/social/members", { params });
  return response.data?.data;
}

export async function getPortfolioProjectsAPI(userId) {
  const response = await api.get("/portfolio/projects", {
    params: userId ? { userId } : {},
  });
  return response.data?.data;
}

export async function createPortfolioProjectAPI(formData) {
  const response = await api.post("/portfolio/projects", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data?.data;
}

export async function updatePortfolioProjectAPI({ projectId, data }) {
  const response = await api.patch(`/portfolio/projects/${projectId}`, data);
  return response.data?.data;
}

export async function deletePortfolioProjectAPI(projectId) {
  const response = await api.delete(`/portfolio/projects/${projectId}`);
  return response.data;
}

export async function getConversationsAPI() {
  const response = await api.get("/messages/conversations");
  return response.data?.data;
}

export async function startConversationAPI(userId) {
  const response = await api.post(`/messages/conversations/with/${userId}`);
  return response.data?.data;
}

export async function getConversationMessagesAPI(conversationId) {
  const response = await api.get(
    `/messages/conversations/${conversationId}`
  );
  return response.data?.data;
}

export async function sendDirectMessageAPI({
  conversationId,
  text,
  replyToMessageId,
}) {
  const response = await api.post(
    `/messages/conversations/${conversationId}`,
    { text, replyToMessageId }
  );
  return response.data?.data;
}

export async function updateDirectMessageAPI({
  conversationId,
  messageId,
  text,
}) {
  const response = await api.patch(
    `/messages/conversations/${conversationId}/${messageId}`,
    { text }
  );
  return response.data?.data;
}

export async function deleteDirectMessageAPI({ conversationId, messageId }) {
  const response = await api.delete(
    `/messages/conversations/${conversationId}/${messageId}`
  );
  return response.data?.data;
}
