import { LayoutDashboard, ListTodo, UserCircle } from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const links = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "My Tasks",
      path: "/tasks",
      icon: ListTodo,
    },
    {
      name: "My Profile",
      path: "/profile",
      icon: UserCircle,
    },
  ];

  return (
    <aside className="w-full lg:w-64 lg:min-h-[calc(100vh-65px)] bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-800 p-3 sm:p-4">
      <p className="hidden lg:block text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-4">
        Main Menu
      </p>

      <nav className="flex lg:flex-col gap-2 overflow-x-auto">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex shrink-0 items-center justify-center lg:justify-start gap-2 lg:gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {link.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
