import api from "@/lib/axios";

export async function getSocialFeedAPI(params) {
  const response = await api.get("/posts", { params });
  return response.data?.data;
}

export async function getSocialSuggestionsAPI() {
  const response = await api.get("/social/suggestions");
  return response.data?.data;
}

export async function createSocialPostAPI(formData) {
  const response = await api.post("/posts", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data?.data;
}

export async function updateSocialPostAPI({ postId, data }) {
  const response = await api.patch(`/posts/${postId}`, data);
  return response.data?.data;
}

export async function deleteSocialPostAPI(postId) {
  const response = await api.delete(`/posts/${postId}`);
  return response.data;
}

export async function setPostLikeAPI({ postId, liked }) {
  const response = await api({
    method: liked ? "post" : "delete",
    url: `/posts/${postId}/like`,
  });
  return response.data;
}

export async function getPostCommentsAPI(postId) {
  const response = await api.get(`/posts/${postId}/comments`);
  return response.data?.data;
}

export async function addPostCommentAPI({ postId, text, parentCommentId }) {
  const response = await api.post(`/posts/${postId}/comments`, {
    text,
    parentCommentId,
  });
  return response.data?.data;
}

export async function setCommentReactionAPI({ commentId, reacted }) {
  const response = await api({
    method: reacted ? "post" : "delete",
    url: `/posts/comments/${commentId}/reaction`,
  });
  return response.data;
}

export async function deletePostCommentAPI(commentId) {
  const response = await api.delete(`/posts/comments/${commentId}`);
  return response.data;
}

export async function reportSocialPostAPI({ postId, reason }) {
  const response = await api.post(`/posts/${postId}/report`, { reason });
  return response.data;
}

export async function setUserFollowAPI({ userId, following }) {
  const response = await api({
    method: following ? "delete" : "post",
    url: `/users/${userId}/follow`,
  });
  return response.data;
}
