import {
  registerAPI,
  loginAPI,
  logoutAPI,
  refreshAPI,
  switchRoleAPI,
  forgotPasswordAPI,
  resetPasswordAPI,
} from "@/services/api/auth.api";

export const authService = {
  register: registerAPI,
  login: loginAPI,
  logout: logoutAPI,
  refresh: refreshAPI,
  switchRole: switchRoleAPI,
  forgotPassword: forgotPasswordAPI,
  resetPassword: resetPasswordAPI,
};
