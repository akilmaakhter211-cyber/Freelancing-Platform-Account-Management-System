import {
  getMyProfileAPI,
  getPublicProfileAPI,
  updateMyProfileAPI,
} from "@/services/api/profile.api";

export const profileService = {
  getMine: getMyProfileAPI,
  getPublic: getPublicProfileAPI,
  updateMine: updateMyProfileAPI,
};
