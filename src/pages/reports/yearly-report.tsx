import { db } from "../../lib/dexie/db";
import { currencyFormatter } from "../../lib/utils";
import type { ICategory, ISource } from "../../types/jsbudgettypes";
import { useLiveQuery } from "dexie-react-hooks";
import { ArrowBigLeft, ArrowBigRight } from "lucide-react";
import { useState } from "react";
import { useRouteLoaderData } from "react-router";

const today = new Date();
  
export function YearlyReport() {
  // Set the initial state to the current year
  const [currentYear, setYear] = useState(today.getFullYear());

  const { categories, sources } = useRouteLoaderData("reports-root") as {
    categories: ICategory[];
    sources: ISource[];
  };

  const startDate = new Date(currentYear, 0, 1).toISOString().split("T")[0]; // First day of year
  const endDate = new Date(currentYear, 12, 0).toISOString().split("T")[0]; // Last day of year
  // Define date range for the current month

  const handlePreviousYear = () => {
    setYear(currentYear - 1);
  };

  const handleNextYear = () => {
    setYear(currentYear + 1);
  };

  console.log("Fetching expenses from", startDate, "to", endDate);

  const expenses = useLiveQuery(
    () =>
      db.expenses
        .where("date")
        .between(startDate, endDate, true, true)
        .toArray(),
    [startDate, endDate],
    [],
  );
  const income = useLiveQuery(
    () =>
      db.incomes
        .where("date")
        .between(startDate, endDate, true, true)
        .toArray(),
    [startDate, endDate],
    [],
  );
  // Calculate totals
  const totalInc = income.reduce((sum, inc) => sum + inc.amount, 0);
  const totalExp = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  // Calculate category totals
  const categoryTotals: Record<string, number> = {};
  expenses.forEach((expense) => {
    const categoryName =
      categories.find((cat) => cat.id === expense.category_id)?.name ||
      "Uncategorized";
    categoryTotals[categoryName] =
      (categoryTotals[categoryName] || 0) + expense.amount;
  });

  // Calculate source totals
  const sourceTotals: Record<string, number> = {};
  income.forEach((inc) => {
    const sourceName =
      sources.find((src) => src.id === inc.source_id)?.name || "Unknown Source";
    sourceTotals[sourceName] = (sourceTotals[sourceName] || 0) + inc.amount;
  });
  const sortedCategories = Object.entries(categoryTotals).sort(
    ([, a], [, b]) => b - a,
  );
  const sortedSources = Object.entries(sourceTotals).sort(
    ([, a], [, b]) => b - a,
  );

  return (
    <div className="container mx-auto">
      <h1 className="mb-4 text-2xl font-bold">Yearly Report</h1>
      <div className="text-muted-foreground mb-6 flex flex-col">
        <div> Overview of expenses and income for</div>
        <div className="flex justify-items-center-safe gap-4">
          <div>
            <ArrowBigLeft onClick={handlePreviousYear} />
          </div>
          <div>{currentYear}</div>
          <div>
            <ArrowBigRight onClick={handleNextYear} />
          </div>
        </div>
      </div>
      <div className="tabs tabs-lift">
        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Totals"
          defaultChecked
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="card bg-base-100 card-xs shadow-sm">
            <div className="card-body">
              <h2 className="card-title">Totals for this year</h2>
              <div className="grid grid-cols-2 items-center justify-between text-lg font-bold">
                <div className="text-red-500">Total expenses:</div>
                <div className="text-right font-mono">
                  {currencyFormatter(totalExp / 100)}
                </div>
              </div>
              <div className="grid grid-cols-2 items-center justify-between text-lg font-bold">
                <div className="text-green-500">Total income:</div>
                <div className="text-right font-mono">
                  {currencyFormatter(totalInc / 100)}
                </div>
              </div>
              <div
                className={`grid grid-cols-2 text-lg font-bold ${totalInc - totalExp >= 0 ? "text-green-500" : "text-red-500"}`}
              >
                <div
                  className={`${totalInc - totalExp >= 0 ? "text-green-500" : "text-red-500"}`}
                >
                  Balance:
                </div>
                <div className="text-right font-mono">
                  {currencyFormatter((totalInc - totalExp) / 100)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Expenses"
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="card bg-base-100 card-xs shadow-sm">
            <div className="card-body">
              <h2 className="card-title">Expenses</h2>
              {sortedCategories.map(([category, total]) => (
                <div
                  key={category}
                  className="grid grid-cols-2 items-center justify-between text-lg font-bold"
                >
                  <div className="text-red-500">{category}:</div>
                  <div className="text-right font-mono">
                    {currencyFormatter(total / 100)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Income"
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="card bg-base-100 card-xs shadow-sm">
            <div className="card-body">
              <h2 className="card-title">Income</h2>
              {sortedSources.map(([source, total]) => (
                <div
                  key={source}
                  className="grid grid-cols-2 items-center justify-between text-lg font-bold"
                >
                  <div className="text-green-500">{source}:</div>
                  <div className="text-right font-mono">
                    {currencyFormatter(total / 100)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
