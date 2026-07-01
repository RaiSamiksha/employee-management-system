import { useNavigate } from "react-router-dom";

import { getLoggedInUser, logoutUser } from "../utils/auth";

function Header({ description }) {
  const navigate = useNavigate();

  const user = getLoggedInUser();

  const displayName = user?.name || "User";

  const handleLogout = () => {
    logoutUser();

    navigate("/");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-sm font-medium text-teal-600">Welcome back</p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            {displayName}
          </h2>

          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
