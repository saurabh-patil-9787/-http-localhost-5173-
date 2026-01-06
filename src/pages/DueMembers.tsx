import { useEffect, useState } from "react";
import { memberApi } from "../services/memberApi";
import type { Member } from "../types/member";
import { isFeeDue } from "../utils/fee";

const DueMembers = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    memberApi
      .getAll()
      .then((res) => setMembers(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading due members...</p>;

  const dueMembers = members.filter(
    (m) => m.status === "active" && isFeeDue(m.expiryDate)
  );

  if (dueMembers.length === 0) {
    return <p className="text-slate-500">No fee dues 🎉</p>;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-rose-600">
        Fee Due Members
      </h2>

      {dueMembers.map((m) => (
        <div
          key={m._id}
          className="bg-white p-4 rounded shadow flex justify-between items-center"
        >
          <div>
            <p className="font-semibold">{m.name}</p>
            <p className="text-sm text-slate-500">{m.mobile}</p>
            <p className="text-xs text-rose-500">
              Expired on {m.expiryDate}
            </p>
          </div>

          <a
            href={`https://wa.me/91${m.mobile}?text=${encodeURIComponent(
              `Hi ${m.name}, your gym fee is due. Please renew to continue workouts 💪`
            )}`}
            target="_blank"
            className="bg-emerald-600 text-white px-3 py-2 rounded text-xs"
          >
            WhatsApp
          </a>
        </div>
      ))}
    </div>
  );
};

export default DueMembers;
