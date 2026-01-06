import { useEffect, useState } from "react";
import { memberApi } from "../services/memberApi";
import { gymApi } from "../services/gymApi";

interface Member {
  _id: string;
  name: string;
  mobile: string;
  expiryDate: string;
  status: "active" | "inactive";
}

const FeeDueMembers = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [gymName, setGymName] = useState("");

  // 🔹 Fetch gym name
  useEffect(() => {
    gymApi
      .getMyGym()
      .then((res) => {
        setGymName(res.data.name);
      })
      .catch(() => {
        setGymName("Your Gym");
      });
  }, []);

  // 🔹 Fetch fee due members
  useEffect(() => {
    memberApi
      .getAll()
      .then((res) => {
        const today = new Date();

        const dueMembers = res.data.filter((m: Member) => {
          return (
            m.status === "active" &&
            new Date(m.expiryDate) < today
          );
        });

        setMembers(dueMembers);
      })
      .catch((err) => {
        console.error("Failed to load members", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const sendWhatsAppReminder = (
    mobile: string,
    memberName: string
  ) => {
    const message = `Hi ${memberName},
Your gym fee is due.
Please renew to continue workouts 💪

– ${gymName}`;

    const url = `https://wa.me/91${mobile}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-600">
        Loading fee due members...
      </div>
    );
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Fee Due Members</h1>

      {members.length === 0 ? (
        <div className="text-slate-500 text-center mt-10">
          🎉 No fee due members
        </div>
      ) : (
        <div className="space-y-4">
          {members.map((member) => (
            <div
              key={member._id}
              className="bg-white border rounded-xl p-4 flex justify-between items-center shadow-sm"
            >
              <div>
                <p className="font-semibold">{member.name}</p>
                <p className="text-sm text-slate-500">
                  📞 {member.mobile}
                </p>
                <p className="text-sm text-red-500">
                  Due on: {member.expiryDate}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => memberApi.markPaid(member._id)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Mark Paid
                </button>

                <button
                  onClick={() =>
                    sendWhatsAppReminder(
                      member.mobile,
                      member.name
                    )
                  }
                  className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Send WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeeDueMembers;
