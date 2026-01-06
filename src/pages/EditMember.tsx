import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { memberApi } from "../services/memberApi";
import type { Member } from "../types/member";

const EditMember = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    memberApi
      .getAll()
      .then((res) => {
        const foundMember = res.data.find(
          (m) => m._id === id
        );
        setMember(foundMember ?? null);
      })
      .catch(() => {
        alert("Failed to load member");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleSave = async () => {
    if (!member) return;

    try {
      await memberApi.update(member._id, {
        name: member.name,
        mobile: member.mobile,
        joiningDate: member.joiningDate,
        expiryDate: member.expiryDate,
      });

      alert("Member updated successfully");
      navigate("/members");
    } catch {
      alert("Failed to update member");
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-600">
        Loading member...
      </div>
    );
  }

  if (!member) {
    return (
      <div className="text-center mt-20 text-slate-500">
        Member not found
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-slate-500 mb-4"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-6">
        Edit Member
      </h1>

      <div className="space-y-4 bg-white p-6 rounded-xl shadow-sm border">
        <input
          className="w-full border rounded-lg px-3 py-2"
          value={member.name}
          onChange={(e) =>
            setMember({ ...member, name: e.target.value })
          }
        />

        <input
          className="w-full border rounded-lg px-3 py-2"
          value={member.mobile}
          onChange={(e) =>
            setMember({ ...member, mobile: e.target.value })
          }
        />

        <input
          type="date"
          className="w-full border rounded-lg px-3 py-2"
          value={member.joiningDate}
          onChange={(e) =>
            setMember({
              ...member,
              joiningDate: e.target.value,
            })
          }
        />

        <input
          type="date"
          className="w-full border rounded-lg px-3 py-2"
          value={member.expiryDate}
          onChange={(e) =>
            setMember({
              ...member,
              expiryDate: e.target.value,
            })
          }
        />

        <button
          onClick={handleSave}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default EditMember;
