import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { memberApi } from "../services/memberApi";

interface Member {
  _id: string;
  name: string;
  expiryDate: string;
  status: "active" | "inactive";
}

const Dashboard = () => {
  const navigate = useNavigate();

  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    memberApi
      .getAll()
      .then((res) => setMembers(res.data))
      .catch(() => alert("Failed to load dashboard data"))
      .finally(() => setLoading(false));
  }, []);

  const today = new Date();

  const totalMembers = members.length;

  const activeMembers = members.filter(
    (m) => m.status === "active"
  ).length;

  const feeDueMembers = members.filter(
    (m) =>
      m.status === "active" &&
      new Date(m.expiryDate) < today
  ).length;

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-600">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border shadow-sm">
          <p className="text-sm text-slate-500">Total Members</p>
          <p className="text-3xl font-bold">{totalMembers}</p>
        </div>

        <div className="bg-white p-5 rounded-xl border shadow-sm">
          <p className="text-sm text-slate-500">Active Members</p>
          <p className="text-3xl font-bold text-green-600">
            {activeMembers}
          </p>
        </div>

        <div
          onClick={() => navigate("/fee-due")}
          className="bg-white p-5 rounded-xl border shadow-sm cursor-pointer hover:bg-red-50"
        >
          <p className="text-sm text-slate-500">Fee Due</p>
          <p className="text-3xl font-bold text-red-600">
            {feeDueMembers}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Click to collect
          </p>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="flex gap-3">
        <button
          onClick={() => navigate("/add-member")}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          ➕ Add Member
        </button>

        <button
          onClick={() => navigate("/members")}
          className="bg-slate-200 px-4 py-2 rounded-lg"
        >
          📋 View Members
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
