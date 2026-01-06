import apiClient from "./apiClient";

export const loginOwner = (mobile: string, password: string) => {
  return apiClient.post("/auth/login", { mobile, password });
};

export const loginAdmin = (username: string, password: string) => {
  return apiClient.post("/auth/admin/login", { username, password });
};
