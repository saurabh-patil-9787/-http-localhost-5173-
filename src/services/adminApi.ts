import api from "./api";

export interface Gym {
  _id: string;
  name: string;
  ownerName: string;
  city?: string;
  subscriptionEnd: string;
  status: "active" | "inactive";
  activeMembers: number;
}

export const adminApi = {
  getAllGyms: () =>
    api.get<Gym[]>("/admin/gyms", {
      headers: {
        "x-admin-secret": localStorage.getItem("adminSecret") || "",
      },
    }),

  markGymPaid: (gymId: string) =>
    api.patch(
      `/admin/gym/${gymId}/pay`,
      {},
      {
        headers: {
          "x-admin-secret": localStorage.getItem("adminSecret") || "",
        },
      }
    ),

  toggleGymStatus: (gymId: string) =>
    api.patch(
      `/admin/gym/${gymId}/toggle`,
      {},
      {
        headers: {
          "x-admin-secret": localStorage.getItem("adminSecret") || "",
        },
      }
    ),

  getGymMembers: (gymId: string) =>
    api.get(`/admin/gym/${gymId}/members`, {
      headers: {
        "x-admin-secret": localStorage.getItem("adminSecret") || "",
      },
    }),
};
