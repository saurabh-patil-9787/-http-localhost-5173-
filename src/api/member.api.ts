import apiClient from "./apiClient";

export const getMembers = (gymId: string) => {
  return apiClient.get(`/members?gymId=${gymId}`);
};

export const addMember = (data: any) => {
  return apiClient.post("/members", data);
};

export const updateMember = (id: string, data: any) => {
  return apiClient.put(`/members/${id}`, data);
};
