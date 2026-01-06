import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { gymApi } from "../services/gymApi";

const GymSetup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [city, setCity] = useState("");
  const [monthlyFee, setMonthlyFee] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !ownerName || !monthlyFee) {
      setError("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      await gymApi.createGym({
        name,
        ownerName,
        city,
        monthlyFee: Number(monthlyFee),
      });

      // ✅ After successful gym creation
      navigate("/", { replace: true });
    } catch (err) {
      console.error(err);
      setError("Failed to create gym. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-1">
          Setup Your Gym
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          One-time setup to start managing members
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 text-red-600 px-4 py-2 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Gym Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Maai Gym"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Owner Name *
            </label>
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Saurabh"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Pune"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Monthly Fee (₹) *
            </label>
            <input
              type="number"
              value={monthlyFee}
              onChange={(e) => setMonthlyFee(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition disabled:opacity-60"
          >
            {loading ? "Creating Gym..." : "Create Gym"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default GymSetup;
