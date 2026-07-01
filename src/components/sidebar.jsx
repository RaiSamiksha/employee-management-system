import { NavLink } from "react-router-dom";

import { getLoggedInUser } from "../utils/auth";

function Sidebar() {
  const user = getLoggedInUser();

  const displayName = user?.name || "User";

  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Active Link Classes
  const navLinkClass = ({ isActive }) =>
    `flex items-center rounded-2xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-white/10 text-white"
        : "text-slate-300 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <aside className="flex w-full flex-col bg-slate-950 text-white lg:w-72 lg:min-h-screen">
      {/* Logo */}
      <div className="border-b border-white/10 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-500 text-sm font-bold text-white shadow-lg shadow-teal-500/30">
            {initials}
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-teal-300/80">
              Dashboard
            </p>

            <h1 className="text-xl font-semibold">HR Hub</h1>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <p className="px-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
          Menu
        </p>

        <div className="mt-4 space-y-2">
          <NavLink to="/dashboard" className={navLinkClass}>
            Overview
          </NavLink>

          <NavLink to="/employees" className={navLinkClass}>
            Employees
          </NavLink>

          <NavLink to="/reports" className={navLinkClass}>
            Reports
          </NavLink>
        </div>

        {/* Account */}
        <div className="mt-8 rounded-3xl bg-slate-900 px-4 py-5 ring-1 ring-white/10">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
            Account
          </p>

          <p className="mt-2 text-lg font-semibold text-white">{displayName}</p>

          <p className="mt-1 text-sm text-slate-400">{user?.email}</p>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;
