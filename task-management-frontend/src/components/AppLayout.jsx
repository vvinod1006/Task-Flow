import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <div className="flex flex-col lg:flex-row">
        <Sidebar />

        <main className="flex-1 min-w-0 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
