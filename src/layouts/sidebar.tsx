import { Link } from "react-router";

export function Sidebar() {

  return (
    <aside
      id="sidebar"
      aria-label="Main navigation"
      className="hidden relative lg:flex flex-col w-64 shrink-0 bg-base-300 text-base-content transition-all duration-300 p-4"
    >
      <div className="mb-8">
        <h1 className="text-xl font-bold text-shadow-accent">JSBudget</h1>
        <p className="text-base-content text-xs">
          Track your expenses and income
        </p>
      </div>
      <nav className="flex flex-col gap-1 p-4" role="navigation">
        <Link
          to="/expenses"
          className="px-3 py-2 rounded-lg  hover:bg-gray-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Expenses
        </Link>
        <Link
          to="/incomes"
          className="px-3 py-2 rounded-lg  hover:bg-gray-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Incomes
        </Link>
        <Link
          to="/reports"
          className="px-3 py-2 rounded-lg  hover:bg-gray-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Reports
        </Link>
        <Link
          to="/settings"
          className="px-3 py-2 rounded-lg  hover:bg-gray-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Settings
        </Link>
      </nav>
    </aside>
  );
}
