import apiClient from "./apiClient";

export const createGym = (data: any) => {
  return apiClient.post("/gyms", data);
};

export const getGyms = () => {
  return apiClient.get("/gyms");
};

export const updateGym = (id: string, data: any) => {
  return apiClient.put(`/gyms/${id}`, data);
};
