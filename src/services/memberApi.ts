import api from "./api";
import type { Member } from "../types/member";

export interface AddMemberPayload {
  name: string;
  mobile: string;
  joiningDate: string;
}

export const memberApi = {
  getAll: () => api.get<Member[]>("/members"),

  add: (data: AddMemberPayload) =>
    api.post("/members", data),

  markPaid: (id: string) =>
    api.patch(`/members/${id}/pay`),

  toggleStatus: (id: string) =>
    api.patch(`/members/${id}/toggle`),

  update: (
    id: string,
    data: {
      name: string;
      mobile: string;
      joiningDate: string;
      expiryDate: string;
    }
  ) => api.put(`/members/${id}`, data),
};
