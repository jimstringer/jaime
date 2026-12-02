import { db } from "../../lib/dexie/db";
import { currencyFormatter } from "../../lib/utils";
import type { ICategory, ISource } from "../../types/jsbudgettypes";
import { useLiveQuery } from "dexie-react-hooks";
import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import type { MouseEvent } from "react";
import { YearMonthSelect } from "../../components/year-month-select";

const initDate = new Date().toISOString().split("T")[0];

type IdTotals = {
  id: string;
  total: number;
};

export function MonthlyReport() {
  // Set the initial state to the current year and month
  const initYear = parseInt(initDate.split("-")[0]);
  const initmonth = parseInt(initDate.split("-")[1]);

  // Passed to YearMonthSelect
  const [selectedYear, setSelectedYear] = useState<number>(initYear);
  const [selectedMonth, setSelectedMonth] = useState<number>(initmonth);
  // Define date range for the current month
  const startDate = new Date(selectedYear, selectedMonth - 1, 1)
    .toISOString()
    .split("T")[0]; // First day of month
  const endDate = new Date(selectedYear, selectedMonth, 0)
    .toISOString()
    .split("T")[0]; // Last day of month

  const { categories, sources } = useLoaderData() as {
    categories: ICategory[];
    sources: ISource[];
  };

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
  //const categoryTotals: Record<string, number> = {};
  const categoryTotals: Record<string, IdTotals> = {};
  expenses.forEach((expense) => {
    const categoryName =
      categories.find((cat) => cat.id === expense.category_id)?.name ||
      "Uncategorized";
    categoryTotals[categoryName] = {
      id: expense.category_id,
      total: (categoryTotals[categoryName]?.total || 0) + expense.amount,
    };
  });

  // Calculate source totals
  const sourceTotals: Record<string, IdTotals> = {};
  income.forEach((inc) => {
    const sourceName =
      sources.find((src) => src.id === inc.source_id)?.name || "Unknown Source";
    sourceTotals[sourceName] = {
      id: inc.source_id,
      total: (sourceTotals[sourceName]?.total || 0) + inc.amount,
    };
  });
  const sortedCategories = Object.entries(categoryTotals).sort(
    ([, a], [, b]) => b.total - a.total,
  );
  const sortedSources = Object.entries(sourceTotals).sort(
    ([, a], [, b]) => b.total - a.total,
  );

  function handleTabClick(event: MouseEvent<HTMLAnchorElement>) {
    const tab = event.currentTarget;
    const totalstab = document.getElementById("totals");
    const expensetab = document.getElementById("expense");
    const incometab = document.getElementById("income");

    if (totalstab && expensetab && incometab) {
      switch (tab.id) {
        case "totals":
          totalstab.className = "tab tab-active";
          expensetab.className = "tab";
          incometab.className = "tab";
          break;
        
        case "expense":
          totalstab.className = "tab";
          expensetab.className = "tab tab-active";
          incometab.className = "tab";
          break;

        case "income":
          totalstab.className = "tab";
          expensetab.className = "tab";
          incometab.className = "tab tab-active";
          break;
      }
    }
  }

  return (
    <div className="container mx-auto bg-base-200 text-base-content">
      <h1 className="mb-4 text-2xl font-bold">Monthly Report</h1>
      <div className=" bg-top flex p-2 justify-center">
        <YearMonthSelect
          year={selectedYear}
          month={selectedMonth}
          setYear={setSelectedYear}
          setMonth={setSelectedMonth}
          currentYear={initYear}
        />
      </div>
      <div className="text-muted-foreground mb-6 flex flex-col">
        <div role="tablist" className="tabs tabs-lift">
<a
          id="totals"
          role="tab"
          onClick={handleTabClick}
          className="tab tab-active"
        >
          Totals
        </a>

        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="card bg-base-100 card-xs shadow-sm">
            <div className="card-body">
              <h2 className="card-title">Totals for this year</h2>
              <div className="grid grid-cols-2 items-center justify-between text-lg font-bold bg-warning text-warning-content">
                <div className="">Expenses:</div>
                <div className="text-right font-mono">
                  {currencyFormatter(totalExp / 100)}
                </div>
              </div>
              <div className="grid grid-cols-2 items-center justify-between text-lg font-bold bg-accent text-accent-content">
                <div className="">Income:</div>
                <div className="text-right font-mono">
                  {currencyFormatter(totalInc / 100)}
                </div>
              </div>
              <div
                className={`grid grid-cols-2 text-lg font-bold 
                  ${totalInc - totalExp >= 0 ? "bg-success text-success-content" : "bg-error text-error-content"}`}
              >
                <div>Balance:</div>
                <div className="text-right font-mono">
                  {currencyFormatter((totalInc - totalExp) / 100)}
                </div>
              </div>
            </div>
          </div>
        </div>


          <a id="expense" role="tab" onClick={handleTabClick} className="tab">
            Expenses
          </a>
          <div className="tab-content bg-base-100 border-base-300 p-6">
            <div className="card bg-base-100 card-xs shadow-sm">
              <div className="card-body">
                <h2 className="card-title">Expenses</h2>
                {sortedCategories.map(([category, cattotals]) => (
                  <div
                    key={category}
                    className="grid grid-cols-2 items-center justify-between text-lg font-bold bg-warning text-warning-content"
                  >
                    <div className="">
                      <Link
                        className="link"
                        to={{
                          pathname: "/reports/categorybreakdown",
                          search: `?cat_id=${cattotals.id}&fromdate=${startDate}&todate=${endDate}`,
                        }}
                      >
                        {category}:
                      </Link>
                    </div>
                    <div className="text-right font-mono">
                      {currencyFormatter(cattotals.total / 100)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <a id="income" role="tab" onClick={handleTabClick} className="tab">
            Income
          </a>
          <div className="tab-content bg-base-100 border-base-300 p-6">
            <div className="card bg-base-100 card-xs shadow-sm">
              <div className="card-body">
                <h2 className="card-title">Income</h2>
                {sortedSources.map(([source, itotals]) => (
                  <div
                    key={source}
                    className="grid grid-cols-2 items-center justify-between text-lg font-bold bg-accent text-accent-content"
                  >
                    <div className="">
                      <Link
                        className="link"
                        to={{
                          pathname: "/reports/sourcebreakdown",
                          search: `?src_id=${itotals.id}&fromdate=${startDate}&todate=${endDate}`,
                        }}
                      >
                        {source}:
                      </Link>
                    </div>
                    <div className="text-right font-mono">
                      {currencyFormatter(itotals.total / 100)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
