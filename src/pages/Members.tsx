import { useEffect, useState } from "react";
import { memberApi } from "../services/memberApi";
import type { Member } from "../types/member";

const Members = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    memberApi
      .getAll()
      .then((res) => setMembers(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading members...</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Members</h2>

      {members.map((m) => (
        <div
          key={m._id}
          className="bg-white p-4 rounded shadow flex justify-between items-center"
        >
          <div>
            <p className="font-semibold">{m.name}</p>
            <p className="text-sm text-gray-500">{m.mobile}</p>
            <p className="text-xs">
              Expiry: {m.expiryDate}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() =>
                memberApi.markPaid(m._id).then(() =>
                  window.location.reload()
                )
              }
              className="px-3 py-1 bg-indigo-600 text-white rounded text-xs"
            >
              Mark Paid
            </button>

            <button
              onClick={() =>
                memberApi.toggleStatus(m._id).then(() =>
                  window.location.reload()
                )
              }
              className="px-3 py-1 bg-slate-200 rounded text-xs"
            >
              {m.status === "active" ? "Disable" : "Activate"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Members;
