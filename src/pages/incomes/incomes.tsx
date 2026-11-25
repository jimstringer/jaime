// List incomes for year/month
import { useState } from "react";
import { YearMonthSelect } from "../../components/year-month-select";
import { useNavigate, useRouteLoaderData } from "react-router";
import type { ISource, IIncome } from "../../types/jsbudgettypes";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../../lib/dexie/db";

const initDate = new Date().toISOString().split("T")[0];

export const Incomes = () => {
  const initYear = parseInt(initDate.split("-")[0]);
  const initmonth = parseInt(initDate.split("-")[1]);

  // Passed to YearMonthSelect
  const [selectedYear, setSelectedYear] = useState<number>(initYear);
  const [selectedMonth, setSelectedMonth] = useState<number>(initmonth);
  const { sources } = useRouteLoaderData("incomes-root") as {
    sources: ISource[];
  };

  // Define date range for the current month
  const startDate = new Date(selectedYear, selectedMonth - 1, 1)
    .toISOString()
    .split("T")[0]; // First day of month
  const endDate = new Date(selectedYear, selectedMonth, 0)
    .toISOString()
    .split("T")[0]; // Last day of month

  const [deleteId, setDeleteId] = useState<string>("");

  //console.log('Fetching incomes from', startDate, 'to', endDate);
  const incomes = useLiveQuery(
    () =>
      db.incomes
        .where("date")
        .between(startDate, endDate, true, true)
        .toArray(),
    [startDate, endDate],
    [],
  );
  // Calculate totals
  const totalInc = incomes.reduce((sum, inc) => sum + inc.amount, 0);

  let navigate = useNavigate();
  //function handleAddClick(event: React.MouseEvent<HTMLButtonElement>): void {
  function handleAddClick(): void {
    //void event;
    navigate("/incomes/add");
  }

  function handleDelete(income: IIncome): void {
    //we need to set the id of the income to delete
    setDeleteId(income.id);
    document.querySelector<HTMLDialogElement>("#confirmdelete")?.showModal();
  }
  async function doDelete(): Promise<void> {
    //we need to set the id of the income to delete
    await db.incomes.delete(deleteId);
    setDeleteId("");
  }

  function doCancelDelete() {
    setDeleteId("");
  }

  function handleEdit(income: IIncome): void {
    navigate(`/incomes/${income.id}`);
  }

  // Define date range for the current month
  //const startDate = new Date(selectedYear, selectedMonth - 1, 1).toISOString().split('T')[0]; // First day of month
  //const endDate = new Date(selectedYear, selectedMonth, 0).toISOString().split('T')[0]; // Last day of month

  return (
    <div className="flex w-full flex-col">
      <div className="flex ">
        <div className="grow-2"></div>
        <h1 className="grow-7 text-2xl text-center">Incomes</h1>
        <button type="button" className="btn btn-soft grow-2" onClick={handleAddClick}>
          Add
        </button>
      </div>
        <div className="bg-top flex p-2 justify-center">
          <YearMonthSelect
            year={selectedYear}
            month={selectedMonth}
            setYear={setSelectedYear}
            setMonth={setSelectedMonth}
            currentYear={initYear}
          />
        </div>
      <div className="text-center">
        Month Total: ${(totalInc / 100).toFixed(2)}
      </div>
      <div className="flex justify-center">
        <dialog id="confirmdelete" className="modal">
          <div className="modal-box bg-warning text-warning-content">
            <h3 className="font-bold text-lg">Warning!</h3>
            <p className="py-4">Confirm Delete Income</p>
            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn" onClick={() => doCancelDelete()}>
                  Cancel
                </button>
                <button className="btn" onClick={() => doDelete()}>
                  Delete
                </button>
              </form>
            </div>
          </div>
        </dialog>
        <ul className=" ">
          {[...incomes].reverse().map((income: IIncome) => (
            <li key={income.id} className="p-1">
              <div className="card bg-base-200 w-80 shadow-sm">
                <div className="card-body">
                  <h2 className="card-title">{income.date}</h2>
                  <div className="grid grid-cols-2">
                    <div>${(income.amount / 100).toFixed(2)}</div>
                    <div>
                      {
                        sources.find((c) => c.id === income.source_id)
                          ?.name
                      }
                    </div>
                  </div>
                  <div className="text-xs uppercase font-semibold opacity-60">
                    {income.tags.join(", ")}
                  </div>
                  <p>{income.comment}</p>
                  <div className="card-actions justify-end">
                    <button
                      onClick={() => handleEdit(income)}
                      className="btn btn-square btn-ghost"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(income)}
                      className="btn btn-square btn-ghost"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
