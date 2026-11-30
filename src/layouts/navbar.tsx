import { NavLink } from "react-router";
//import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { themeChange } from "theme-change";

export function Navbar() {
  useEffect(() => {
    themeChange(false);
  }, []);

  function handleLinkClick(): void {
    const activeElement = document.activeElement;
    if (activeElement instanceof HTMLElement) {
      activeElement.blur();
    }
  }

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div
            id="dropdownNav"
            tabIndex={0}
            role="button"
            className="btn btn-ghost lg:hidden"
          >
            <svg
              aria-label="Menu"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-xl dropdown-content min-h-2/3 bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li onClick={handleLinkClick}>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "text-primary" : "")}
              >
                Home
              </NavLink>
            </li>
            <li onClick={handleLinkClick}>
              <NavLink
                to="/expenses"
                className={({ isActive }) => (isActive ? "text-primary" : "")}
              >
                Expenses
              </NavLink>
            </li>
            <li onClick={handleLinkClick}>
              <NavLink
                to="/incomes"
                className={({ isActive }) => (isActive ? "text-primary" : "")}
              >
                Incomes
              </NavLink>
            </li>
            <li onClick={handleLinkClick}>
              <NavLink
                to="/reports"
                className={({ isActive }) => (isActive ? "text-primary" : "")}
              >
                Reports
              </NavLink>
            </li>
            <li onClick={handleLinkClick}>
              <NavLink
                to="/settings"
                className={({ isActive }) => (isActive ? "text-primary" : "")}
              >
                Settings
              </NavLink>
            </li>
            <li onClick={handleLinkClick}>
              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? "text-primary" : "")}
              >
                About
              </NavLink>
            </li>
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">JsBudget</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-lg menu-horizontal px-1">
          <li onClick={handleLinkClick}>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "text-primary" : "")}
            >
              Home
            </NavLink>
          </li>
          <li onClick={handleLinkClick}>
            <NavLink
              to="/expenses"
              className={({ isActive }) => (isActive ? "text-primary" : "")}
            >
              Expenses
            </NavLink>
          </li>
          <li onClick={handleLinkClick}>
            <NavLink
              to="/incomes"
              className={({ isActive }) => (isActive ? "text-primary" : "")}
            >
              Incomes
            </NavLink>
          </li>
          <li onClick={handleLinkClick}>
            <NavLink
              to="/reports"
              className={({ isActive }) => (isActive ? "text-primary" : "")}
            >
              Reports
            </NavLink>
          </li>
          <li onClick={handleLinkClick}>
            <NavLink
              to="/settings"
              className={({ isActive }) => (isActive ? "text-primary" : "")}
            >
              Settings
            </NavLink>
          </li>
          <li onClick={handleLinkClick}>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? "text-primary" : "")}
            >
              About
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost rounded-field"
          >
            Theme
          </div>
          <ul
            tabIndex={-1}
            className="menu dropdown-content bg-base-200 rounded-box z-1 mt-4 w-52 p-2 shadow-sm"
          >
            <li>
              <button
                className="btn"
                data-set-theme=""
                onClick={handleLinkClick}
              >
                Default
              </button>
            </li>
            <li>
              <button
                className="btn"
                data-set-theme="caramellatte"
                data-act-class="btn-active"
                onClick={handleLinkClick}
              >
                Caramellatte
              </button>
            </li>
            <li>
              <button
                className="btn"
                data-set-theme="dim"
                data-act-class="btn-active"
                onClick={handleLinkClick}
              >
                dim
              </button>
            </li>
            <li>
              <button
                className="btn"
                data-set-theme="nord"
                data-act-class="btn-active"
                onClick={handleLinkClick}
              >
                nord
              </button>
            </li>
            <li>
              <button
                className="btn"
                data-set-theme="forest"
                data-act-class="btn-active"
                onClick={handleLinkClick}
              >
                forest
              </button>
            </li>
            <li>
              <button
                className="btn"
                data-set-theme="winter"
                data-act-class="btn-active"
                onClick={handleLinkClick}
              >
                winter
              </button>
            </li>
            <li>
              <button
                className="btn"
                data-set-theme="coffee"
                data-act-class="btn-active"
                onClick={handleLinkClick}
              >
                coffee
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
