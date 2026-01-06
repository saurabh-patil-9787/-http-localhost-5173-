import { useEffect, useState } from "react";
import { memberApi } from "../services/memberApi";
import { useNavigate } from "react-router-dom";

interface Member {
  _id: string;
  name: string;
  mobile: string;
  expiryDate: string;
  status: "active" | "inactive";
}

const MembersList = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = () => {
    setLoading(true);
    memberApi
      .getAll()
      .then((res) => setMembers(res.data))
      .catch(() => alert("Failed to load members"))
      .finally(() => setLoading(false));
  };

  const markPaid = async (id: string) => {
    try {
      await memberApi.markPaid(id);
      loadMembers(); // refresh list
    } catch {
      alert("Failed to mark paid");
    }
  };

  const toggleStatus = async (id: string) => {
    try {
      await memberApi.toggleStatus(id);
      loadMembers();
    } catch {
      alert("Failed to update status");
    }
  };

  // 🔄 LOADING STATE
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-600">
        Loading members...
      </div>
    );
  }

  // 📭 EMPTY STATE
  if (members.length === 0) {
    return (
      <div className="max-w-3xl mx-auto p-6 text-center">
        <h2 className="text-xl font-bold mb-2">No Members Found</h2>
        <p className="text-slate-500 mb-6">
          Start by adding your first gym member.
        </p>
        <button
          onClick={() => navigate("/add-member")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold"
        >
          ➕ Add Member
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Members</h1>
        <button
          onClick={() => navigate("/add-member")}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm"
        >
          ➕ Add Member
        </button>
      </div>

      <div className="space-y-4">
        {members.map((member) => {
          const isExpired =
            new Date(member.expiryDate) < new Date();

          return (
            <div
              key={member._id}
              className="bg-white border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              {/* LEFT */}
              <div>
                <p className="font-semibold text-lg">
                  {member.name}
                </p>
                <p className="text-sm text-slate-500">
                  📞 {member.mobile}
                </p>
                <p
                  className={`text-sm ${
                    isExpired
                      ? "text-red-600"
                      : "text-emerald-600"
                  }`}
                >
                  Expiry: {member.expiryDate}
                </p>
              </div>

              {/* RIGHT ACTIONS */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => markPaid(member._id)}
                  className="bg-emerald-600 text-white px-3 py-2 rounded text-sm"
                >
                  Renew
                </button>

                <button
                  onClick={() => toggleStatus(member._id)}
                  className={`px-3 py-2 rounded text-sm ${
                    member.status === "active"
                      ? "bg-rose-600 text-white"
                      : "bg-slate-300 text-slate-700"
                  }`}
                >
                  {member.status === "active"
                    ? "Disable"
                    : "Activate"}
                </button>

                <button
                  onClick={() =>
                    navigate(`/edit-member/${member._id}`)
                  }
                  className="bg-slate-800 text-white px-3 py-2 rounded text-sm"
                >
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MembersList;
