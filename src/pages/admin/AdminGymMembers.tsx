import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { adminApi } from "../../services/adminApi";

interface Member {
  _id: string;
  name: string;
  mobile: string;
  expiryDate: string;
  status: "active" | "inactive";
}

const AdminGymMembers = () => {
  const { gymId } = useParams();
  const navigate = useNavigate();

  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!gymId) return;

    adminApi
      .getGymMembers(gymId)
      .then((res) => setMembers(res.data))
      .finally(() => setLoading(false));
  }, [gymId]);

  // ✅ EXPORT TO CSV FUNCTION (TASK 2)
  const exportCSV = () => {
    const headers = "Name,Mobile,Expiry Date,Status\n";
    const rows = members
      .map(
        (m) =>
          `${m.name},${m.mobile},${m.expiryDate},${m.status}`
      )
      .join("\n");

    const blob = new Blob([headers + rows], {
      type: "text/csv",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "gym-members.csv";
    a.click();

    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-slate-600">
        Loading members...
      </div>
    );
  }

  return (
    <div className="p-4 max-w-6xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            Gym Members
          </h1>
          <p className="text-sm text-slate-500">
            Manage and export member data
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">
          {/* EXPORT BUTTON */}
          <button
            onClick={exportCSV}
            className="bg-indigo-600 text-white px-4 py-2 rounded text-sm"
          >
            Export Excel
          </button>

          {/* BACK BUTTON */}
          <button
            onClick={() => navigate(-1)}
            className="bg-slate-200 text-slate-800 px-4 py-2 rounded text-sm"
          >
            Back
          </button>
        </div>
      </div>

      {/* EMPTY STATE */}
      {members.length === 0 ? (
        <p className="text-slate-500 text-center mt-20">
          No members found
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border rounded-lg text-sm bg-white">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">
                  Name
                </th>
                <th className="p-3">
                  Mobile
                </th>
                <th className="p-3">
                  Expiry
                </th>
                <th className="p-3">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {members.map((m) => (
                <tr
                  key={m._id}
                  className="border-t"
                >
                  <td className="p-3">
                    {m.name}
                  </td>
                  <td className="p-3">
                    {m.mobile}
                  </td>
                  <td className="p-3">
                    {m.expiryDate}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        m.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminGymMembers;
