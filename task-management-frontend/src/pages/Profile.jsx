import { UserCircle, Mail, ShieldCheck, Hash } from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  const initials = user.fullName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const details = [
    {
      label: "Full Name",
      value: user.fullName,
      icon: UserCircle,
      color: "text-blue-400",
    },
    {
      label: "Email Address",
      value: user.email,
      icon: Mail,
      color: "text-purple-400",
    },
    {
      label: "User ID",
      value: user.id,
      icon: Hash,
      color: "text-yellow-400",
    },
    {
      label: "Account Type",
      value: "Standard User",
      icon: ShieldCheck,
      color: "text-green-400",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">My Profile</h1>

        <p className="text-slate-400 mt-2">View your account information.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
            {initials || "U"}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">{user.fullName}</h2>

            <p className="text-slate-400 mt-1">{user.email}</p>

            <span className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              Authenticated Account
            </span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
        <h3 className="text-xl font-semibold text-white mb-6">
          Account Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex items-start gap-4">
                <div className="bg-slate-800 p-3 rounded-lg">
                  <Icon className={item.color} size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-slate-400">{item.label}</p>

                  <p className="text-white font-medium mt-1 break-all">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Profile;
