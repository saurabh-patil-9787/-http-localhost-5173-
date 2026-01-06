import { Link, Outlet } from "react-router-dom";
import { useState } from "react";

const AppLayout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static z-30
          h-full w-64
          bg-indigo-600 text-white
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div className="p-4 text-xl font-bold border-b border-indigo-500">
          Maai Gym
        </div>

        <nav className="p-4 space-y-4">
          <Link
            to="/dashboard"
            onClick={() => setOpen(false)}
            className="block hover:opacity-80"
          >
            Dashboard
          </Link>
          <Link
            to="/members"
            onClick={() => setOpen(false)}
            className="block hover:opacity-80"
          >
            Members
          </Link>
        </nav>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-h-screen md:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-xl"
            onClick={() => setOpen(true)}
          >
            ☰
          </button>

          <h1 className="font-semibold text-lg">Gym Management</h1>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
