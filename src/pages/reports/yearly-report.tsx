import { db } from "../../lib/dexie/db";
import { currencyFormatter } from "../../lib/utils";
import type { ICategory, ISource } from "../../types/jsbudgettypes";
import { useLiveQuery } from "dexie-react-hooks";
import { ArrowBigLeft, ArrowBigRight } from "lucide-react";
import { useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router";
import type { MouseEvent } from "react";

//const today = new Date();

type IdTotals = {
  id: string;
  total: number;
};

export function YearlyReport() {

  const { categories, sources, today } = useLoaderData() as {
    categories: ICategory[];
    sources: ISource[];
    today: Date;
  };
  // Set the initial state to the current year
  const [currentYear, setYear] = useState(today.getFullYear());
  let navigate = useNavigate();

  const startDate = new Date(currentYear, 0, 1).toISOString().split("T")[0]; // First day of year
  const endDate = new Date(currentYear, 12, 0).toISOString().split("T")[0]; // Last day of year
  // Define date range for the current month
  const lastExportDate = localStorage.getItem("lastExportDate");
  const installHelpShown = localStorage.getItem("installHelpShown");

  if (!lastExportDate) {
    // If no last export date is found, set it to today
    localStorage.setItem("lastExportDate", today.toISOString());
  }

  if (!installHelpShown) {
    // If no install help shown is found, navigate to the install page to help user setup as pwa
    navigate("/install");
  }


  let daysSince = -1;
  if (lastExportDate) {
    const lastExport = new Date(lastExportDate);
    //const timeDiff = today.getTime() - lastExport.getTime();
    //const days = Math.floor(timeDiff);
    daysSince = Math.floor((today.getTime() - lastExport.getTime()) / (1000 * 60 * 60 * 24));
    // console.log("Days since last export:", days);
    // console.log("Todays date:", today.toISOString());
    // console.log("Last export date:", lastExportDate);
    // console.log("Timediff:", timeDiff);
    // console.log(today.getTime(), lastExport.getTime());
    // console.log("Days since last export:", daysSince);
  }

  const handlePreviousYear = () => {
    setYear(currentYear - 1);
  };

  const handleNextYear = () => {
    setYear(currentYear + 1);
  };

  //console.log("Fetching expenses from", startDate, "to", endDate);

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
      <h1 className="mb-4 text-2xl font-bold">Yearly Report</h1>
      <div className="text-muted-foreground mb-6 flex flex-col">
        <div
          className={
            "relative flex flex-col items-center " +
            (daysSince !== -1 && daysSince < 7 ? " hidden" : " p-4")
          }
        >
          <Link
            className="link animate-bounce text-2xl font-bold bg-warning text-warning-content"
            to={{
              pathname: "/settings/export",
            }}
          >
            Please Backup!
          </Link>
        </div>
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
  );
}
