import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminApi} from "../../services/adminApi";
import type { Gym } from "../../services/adminApi";

import type { AxiosResponse } from "axios";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [gyms, setGyms] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getAllGyms()
      .then((res: AxiosResponse<Gym[]>) => {
        setGyms(res.data);
      })
      .catch((err) => {
        console.error("Failed to load gyms", err);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-600">
        Loading admin dashboard...
      </div>
    );
  }

  return (
    <div className="p-4 max-w-6xl mx-auto">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-slate-500 text-sm">
          Manage all registered gyms
        </p>
      </div>

      {/* EMPTY STATE */}
      {gyms.length === 0 ? (
        <div className="text-center text-slate-500 mt-20">
          No gyms registered yet
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {gyms.map((gym) => (
            <div
              key={gym._id}
              className="bg-white border rounded-xl p-4 shadow-sm flex flex-col justify-between"
            >
              {/* GYM INFO */}
              <div>
                <h2 className="text-lg font-semibold">{gym.name}</h2>

                <p className="text-sm text-slate-500">
                  Owner: {gym.ownerName}
                </p>

                <p className="text-sm mt-1">
                  Active Members:{" "}
                  <span className="font-medium">
                    {gym.activeMembers}
                  </span>
                </p>

                <p className="text-sm">
                  Subscription Ends:{" "}
                  <span className="font-medium">
                    {gym.subscriptionEnd}
                  </span>
                </p>

                <p className="text-sm mt-1">
                  Status:{" "}
                  <span
                    className={`px-2 py-0.5 rounded text-xs ${
                      gym.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {gym.status}
                  </span>
                </p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap gap-2 mt-4">
                {/* ✅ VIEW MEMBERS BUTTON (TASK 1) */}
                <button
                  onClick={() =>
                    navigate(`/admin/gym/${gym._id}/members`)
                  }
                  className="px-3 py-1 bg-slate-800 text-white rounded text-sm"
                >
                  View Members
                </button>

                {/* MARK PAID */}
                <button
                  onClick={() => adminApi.markGymPaid(gym._id)}
                  className="px-3 py-1 bg-green-600 text-white rounded text-sm"
                >
                  Mark Paid
                </button>

                {/* TOGGLE ACTIVE / INACTIVE */}
                <button
                  onClick={() =>
                    adminApi.toggleGymStatus(gym._id)
                  }
                  className={`px-3 py-1 rounded text-sm ${
                    gym.status === "active"
                      ? "bg-red-500 text-white"
                      : "bg-indigo-600 text-white"
                  }`}
                >
                  {gym.status === "active"
                    ? "Deactivate"
                    : "Activate"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
