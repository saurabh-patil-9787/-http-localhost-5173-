import api from "./api";

export const gymApi = {
  getMyGym: () => api.get("/gym/me"),
  createGym: (data: {
    name: string;
    ownerName: string;
    monthlyFee: number;
    city?: string;
  }) => api.post("/gym", data),
};
