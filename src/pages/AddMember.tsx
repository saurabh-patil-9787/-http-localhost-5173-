import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { memberApi } from "../services/memberApi";

const AddMember = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [joiningDate, setJoiningDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !mobile || !joiningDate) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await memberApi.add({
        name,
        mobile,
        joiningDate,
      });

      alert("Member added successfully");
      navigate("/members");
    } catch (error) {
      console.error(error);
      alert("Failed to add member");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-slate-500 mb-4"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-6">Add New Member</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-sm border space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">
            Member Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Enter member name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Mobile Number
          </label>
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            placeholder="10 digit mobile number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Joining Date
          </label>
          <input
            type="date"
            value={joiningDate}
            onChange={(e) => setJoiningDate(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Member"}
        </button>
      </form>
    </div>
  );
};

export default AddMember;
