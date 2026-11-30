import {
  addPostCommentAPI,
  createSocialPostAPI,
  deletePostCommentAPI,
  deleteSocialPostAPI,
  getPostCommentsAPI,
  getSocialFeedAPI,
  getSocialSuggestionsAPI,
  reportSocialPostAPI,
  setCommentReactionAPI,
  setPostLikeAPI,
  setUserFollowAPI,
  updateSocialPostAPI,
} from "@/services/api/social.api";

export const socialService = {
  getFeed: getSocialFeedAPI,
  getSuggestions: getSocialSuggestionsAPI,
  createPost: createSocialPostAPI,
  updatePost: updateSocialPostAPI,
  deletePost: deleteSocialPostAPI,
  setLike: setPostLikeAPI,
  getComments: getPostCommentsAPI,
  addComment: addPostCommentAPI,
  setCommentReaction: setCommentReactionAPI,
  deleteComment: deletePostCommentAPI,
  reportPost: reportSocialPostAPI,
  setFollow: setUserFollowAPI,
};
