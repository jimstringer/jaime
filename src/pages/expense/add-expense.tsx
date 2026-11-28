import { useState, type KeyboardEvent, type ChangeEvent } from "react";
import { TagComplete } from "../../components/tagcomplete";
import type { ICategory, IExpenseFormData } from "../../types/jsbudgettypes";
import { useNavigate, useRouteLoaderData } from "react-router";
import { addExpense } from "../../lib/dexie/db";

const initDate = new Date().toISOString().split("T")[0];

export const AddExpense = () => {
  const [error, setError] = useState<string>("");
  const [tags, setTags] = useState<string[]>([]);
  const [expenseDate, setExpenseDate] = useState<string>(initDate);
  const [dateError, setDateError] = useState<boolean>(false);
  const [expenseAmount, setExpenseAmount] = useState<string>("");
  const [amountError, setAmountError] = useState<boolean>(false);
  const [expenseCat, setExpenseCat] = useState<string>("Pick a category");
  const [catError, setCatError] = useState<boolean>(false);
  const [expenseComment, setExpenseComment] = useState<string>("");

  const { categories, tagsuggestions } = useRouteLoaderData(
    "expenses-root",
  ) as {
    categories: ICategory[];
    tagsuggestions: string[];
  };

  let navigate = useNavigate();

  function handleKeydown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === "Enter") {
      // do nothing for now
      //event.preventDefault;
    }
  }

  async function saveExpense() {
    var valid = true;
    // validate there is a amount and category and date
    const re = new RegExp(/^\d{4}-\d{2}-\d{2}$/);
    if (!re.test(expenseDate)) {
      setDateError(true); // this should never happen as input only allows date
      valid = false;
    }
    const amount = Math.trunc(Number(expenseAmount) * 100); // convert to cents
    if (amount == 0) {
      valid = false;
      setAmountError(true);
    }

    if (expenseCat === "Pick a category") {
      setCatError(true);
      valid = false;
    }

    if (valid) {
      // Save expense to dexie
      const expense: IExpenseFormData = {
        date: expenseDate,
        amount: Math.trunc(Number(expenseAmount) * 100), // convert to cents
        category_id: expenseCat,
        comment: expenseComment,
        tags: tags,
      };
      try {
        await addExpense(expense);
        //after save go back to list
        navigate("/expenses");
      } catch (error: unknown) {
        setError(error instanceof Error ? error.message : "Unable to save expense");
      }
    }
  }

  function handleDateChange(
    event: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ): void {
    setExpenseDate(event.target.value);
    setDateError(false); //clear the error
  }

  const handleExpenseAmountChange = (
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    //var regex = /^[1-9]\d*(((,\d{3}){1})?(\.\d{0,2})?)$/;
    setAmountError(false);
    let amt = e.target.value;
    let regex = /^[0-9]\d*((\.\d{0,2})?)$/;
    if (amt && regex.test(amt)) {
      setExpenseAmount(amt);
    } else {
      setExpenseAmount("");
    }
  };
  const handleExpenseCatChange = (
    e: ChangeEvent<HTMLSelectElement, HTMLSelectElement>,
  ) => {
    setCatError(false);
    setExpenseCat(e.target.value);
  };

  const handleExpenseComment = (
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    setExpenseComment(e.target.value);
  };

  function doCancelDelete(): void {
    navigate("/expenses");
  }

  return (
    <section className="card card-border bg-base-100 shadow-sm mx-auto max-w-md">
      <div className="card-body">
        <header className="space-y-2">
          <h1 className="card-title">Enter Expense</h1>
          <p className="text-base-content/70">Record what you bought.</p>
        </header>
        {error && (
          <p style={{ color: "red", fontWeight: "bold" }}>❌ {error}</p>
        )}

        <div className="space-y-2">
          <div className="space-y-2">
            <label htmlFor="date" className="label">
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              className="input w-full"
              value={expenseDate}
              onChange={handleDateChange}
            />
            <p
              id="dateerror"
              className={`label text-error " ${dateError ? "" : "hidden"}`}
            >
              invalid date
            </p>
          </div>
          <div className="space-y-2">
            <label htmlFor="amount" className="label">
              Amount
            </label>
            <input
              type="text"
              id="amount"
              name="amount"
              className="input w-full"
              inputMode="decimal"
              value={expenseAmount}
              onChange={handleExpenseAmountChange}
              required
            />
            <p
              id="amounterror"
              className={`label text-error " ${amountError ? "" : "hidden"}`}
            >
              invalid amount
            </p>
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
              value={expenseCat}
              onChange={handleExpenseCatChange}
            >
              <option disabled={true}>Pick a category</option>
              {categories.filter(cat => cat.is_active).map((category) => (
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
            <p
              id="caterror"
              className={`label text-error " ${catError ? "" : "hidden"}`}
            >
              required
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="taginput" className="label">
              Tags (uppercase separated by ,)
            </label>
            <TagComplete
              possibleValues={tagsuggestions}
              handleKeydown={handleKeydown}
              setTags={setTags}
              tags={tags}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="comment" className="label">
              Comment
            </label>
            <input
              type="text"
              id="comment"
              name="comment"
              className="input w-full"
              value={expenseComment}
              onChange={handleExpenseComment}
            />
          </div>
          <div className="space-x-2">
            <button
              type="button"
              className="btn btn-primary"
              onClick={saveExpense}
            >
              Save
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => doCancelDelete()}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
