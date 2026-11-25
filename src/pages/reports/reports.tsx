/* A menu for reports. This will be a place to view various reports and charts based on the data. */

import { NavLink } from "react-router";

export function Reports() {
  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">Reports</h1>
      <ul className="menu lg:menu-sm w-full p-2">
        <li className="p-2">
          <NavLink to="/reports/yearly" className="btn">
            Yearly Summary
          </NavLink>
        </li>
        <li className="p-2">
          <NavLink to="/reports/categorybreakdown" className="btn">
            Category Breakdown
          </NavLink>
        </li>
        <li className="p-2">
          <NavLink to="/reports/sourcebreakdown" className="btn">
            Source Breakdown
          </NavLink>
        </li>
        <li className="p-2">
          <NavLink to="/reports/expensetagreport" className="btn">
            Expense Tag Report
          </NavLink>
        </li>
        <li className="p-2">
          <NavLink to="/reports/incometagreport" className="btn">
            Income Tag Report
          </NavLink>
        </li>
        <li className="p-2">
          <NavLink to="/reports/year-to-year" className="btn">
            Year-to-Year Comparison
          </NavLink>
        </li>
      </ul>
    </div>
  );
}
