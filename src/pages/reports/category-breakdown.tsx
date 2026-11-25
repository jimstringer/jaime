// Show expenses for category for date range
// route may contain the category and date range if comimg from click on report

import { type ChangeEvent } from "react";
import { useLoaderData, useNavigate, useSearchParams } from "react-router";
import type { ICategory, IExpense } from "../../types/jsbudgettypes";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../../lib/dexie/db";

const initDate = new Date().toISOString().split("T")[0];

export const CategoryBreakdown = () => {

  // search params are always strings so year and month require change
  const [searchParams, setSearchParams] = useSearchParams({
    cat_id: "Pick a category",
    fromdate: initDate,
    todate: initDate,
  });

  const { categories } = useLoaderData() as {
    categories: ICategory[];
  };

  let navigate = useNavigate();

  // Define date range for the current month
  /* const startDate = new Date(selectedYear, selectedMonth - 1, 1)
    .toISOString()
    .split("T")[0]; // First day of month
  const endDate = new Date(selectedYear, selectedMonth, 0)
    .toISOString()
    .split("T")[0]; // Last day of month
 */
  const startDate = searchParams.get("fromdate");
  const endDate = searchParams.get("todate");

  // dexie does not query on multiple where so and is a callback that filters on category_id
  const expenses = useLiveQuery(
    () =>
      db.expenses
        .where("date")
        .between(startDate, endDate, true, true)
        .and((exp) => exp.category_id === searchParams.get("cat_id"))
        .toArray(),
    [startDate, endDate, searchParams],
    [],
  );

  // Calculate totals
  const totalExp = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const handleCatChange = (
    e: ChangeEvent<HTMLSelectElement, HTMLSelectElement>,
  ) => {
    //setSelectedCat(e.target.value);
    setSearchParams((searchParams) => {
      searchParams.set("cat_id", e.target.value);
      return searchParams;
    });
  };

  function handleEdit(expense: IExpense): void {
    navigate(`/expenses/${expense.id}`);
  }

  function handleDelete(expense: IExpense): void {
    console.log(expense.id);
    throw new Error("Function not implemented.");
  }

  function handleFromDateChange(
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ): void {
    setSearchParams((searchParams) => {
      searchParams.set("fromdate", e.target.value);
      return searchParams;
    });
  }

  function handleToDateChange(
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ): void {
    setSearchParams((searchParams) => {
      searchParams.set("todate", e.target.value);
      return searchParams;
    });
  }

  return (
    <div className="flex flex-col">
        <p>Search for expenses for category over date range</p>
      <div className=" bg-top flex p-2 justify-center">
        <div className="space-y-2">
          <label htmlFor="fromdate" className="label">
            Date
          </label>
          <input
            type="date"
            id="fromdate"
            name="fromdate"
            className="input w-full"
            /* as string required to quiet typescript. I must make sure fromdate is never null*/
            value={searchParams.get("fromdate") as string}
            onChange={handleFromDateChange}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="todate" className="label">
            Date
          </label>
          <input
            type="date"
            id="todate"
            name="todate"
            className="input w-full"
            value={searchParams.get("todate") ?? ""}
            onChange={handleToDateChange}
          />
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="category" className="label">
          Category
        </label>
        <select
          //defaultValue="Pick a category"
          className="select w-full"
          id="category"
          name="category"
          value={searchParams.get("cat_id") as string}
          onChange={handleCatChange}
        >
          <option disabled={true}>Pick a category</option>
          {categories.map((category) => (
            <option
              disabled={!category.is_active}
              key={category.id}
              value={category.id}
            >
              {category.name}
              <span className="text-error">
                {category.is_active ? "" : " inactive"}
              </span>
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col">
      <div className="text-center">Total: ${(totalExp / 100).toFixed(2)}</div>
        <ul className="p-2">
          {[...expenses].reverse().map((expense: IExpense) => (
            <li key={expense.id} className="p-1">
              <div className="card bg-base-200 w-80 shadow-sm">
                <div className="card-body">
                  <h2 className="card-title">{expense.date}</h2>
                  <div className="grid grid-cols-2">
                    <div>${(expense.amount / 100).toFixed(2)}</div>
                    <div>
                      {
                        categories.find((c) => c.id === expense.category_id)
                          ?.name
                      }
                    </div>
                  </div>
                  <div className="text-xs uppercase font-semibold opacity-60">
                    {expense.tags.join(", ")}
                  </div>
                  <p>{expense.comment}</p>
                  <div className="card-actions justify-end">
                    <button
                      onClick={() => handleEdit(expense)}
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
                      onClick={() => handleDelete(expense)}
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
