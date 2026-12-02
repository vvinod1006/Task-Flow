import { CheckSquare, LogOut, UserCircle } from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800">
      <div className="max-w-screen-2xl mx-auto px-5 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-3"
        >
          <div className="bg-blue-600 p-2 rounded-lg">
            <CheckSquare size={23} className="text-white" />
          </div>

          <span className="text-xl font-bold text-white">TaskFlow</span>
        </button>

        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition"
          >
            <UserCircle size={20} />

            <span className="hidden sm:block text-sm">
              {user?.fullName || "My Profile"}
            </span>
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-slate-300 hover:text-red-400 transition"
          >
            <LogOut size={19} />

            <span className="hidden sm:block text-sm">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
