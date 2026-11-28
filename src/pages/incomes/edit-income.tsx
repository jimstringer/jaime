import { useState, type KeyboardEvent, type ChangeEvent } from "react";
import { TagComplete } from "../../components/tagcomplete";
import type {
  IIncome,
  ISource,
  IIncomeFormData,
} from "../../types/jsbudgettypes";
import { useLoaderData, useNavigate, useRouteLoaderData } from "react-router";
import { updateIncome } from "../../lib/dexie/db";

//const initDate = new Date().toISOString().split("T")[0];

export const EditIncome = () => {
  const [error, setError] = useState<string>("");
  const { income } = useLoaderData() as { income: IIncome };
  const [tags, setTags] = useState<string[]>(income.tags);
  const [incomeDate, setIncomeDate] = useState<string>(income.date);
  const [dateError, setDateError] = useState<boolean>(false);
  const [incomeAmount, setIncomeAmount] = useState<string>(
    (income.amount / 100).toFixed(2),
  );
  const [amountError, setAmountError] = useState<boolean>(false);
  const [incomeSource, setIncomeSource] = useState<string>(income.source_id);
  const [sourceError, setSourceError] = useState<boolean>(false);
  const [incomeComment, setIncomeComment] = useState<string>(income.comment);

  const { sources, tagsuggestions } = useRouteLoaderData("incomes-root") as {
    sources: ISource[];
    tagsuggestions: string[];
  };

  let navigate = useNavigate();

  function handleKeydown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === "Enter") {
      // do nothing for now
      //event.preventDefault;
    }
  }

  async function saveIncome() {
    console.log(tags);
    var valid = true;
    // validate there is a amount and sourceegory and date
    const re = new RegExp(/^\d{4}-\d{2}-\d{2}$/);
    console.log(incomeDate);
    console.log(re.test(incomeDate));
    if (!re.test(incomeDate)) {
      setDateError(true); // this should never happen as input only allows date
      valid = false;
    }
    const amount = Math.trunc(Number(incomeAmount) * 100); // convert to cents
    if (amount == 0) {
      valid = false;
      setAmountError(true);
    }

    if (incomeSource === "Pick a source") {
      setSourceError(true);
      valid = false;
    }

    if (valid) {
      // update income
      const partial: IIncomeFormData = {
        date: incomeDate,
        amount: Math.trunc(Number(incomeAmount) * 100), // convert to cents
        source_id: incomeSource,
        comment: incomeComment,
        tags: tags,
      };
      try {
        await updateIncome(income.id, partial);
        //after save go back to list
        navigate("/Incomes");
      } catch (error: unknown) {
        setError(error instanceof Error ? error.message : "Unable to save income");
      }
    }
  }

  function handleDateChange(
    event: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ): void {
    setIncomeDate(event.target.value);
    setDateError(false); //clear the error
  }

  const handleIncomeAmountChange = (
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    //var regex = /^[1-9]\d*(((,\d{3}){1})?(\.\d{0,2})?)$/;
    setAmountError(false);
    let amt = e.target.value;
    let regex = /^[0-9]\d*((\.\d{0,2})?)$/;
    if (amt && regex.test(amt)) {
      setIncomeAmount(amt);
    } else {
      setIncomeAmount("");
    }
  };
  const handleIncomeSourceChange = (
    e: ChangeEvent<HTMLSelectElement, HTMLSelectElement>,
  ) => {
    setSourceError(false);
    setIncomeSource(e.target.value);
  };

  const handleIncomeComment = (
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    setIncomeComment(e.target.value);
  };

  function doCancelDelete(): void {
    navigate("/incomes");
  }

  return (
    <section className="card card-border bg-base-100 shadow-sm mx-auto max-w-md">
      <div className="card-body">
        <header className="space-y-2">
          <h1 className="card-title">Edit Income</h1>
          <p className="text-base-content/70">Edit this income.</p>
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
              value={incomeDate}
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
              value={incomeAmount}
              onChange={handleIncomeAmountChange}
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
            <label htmlFor="sourceegory" className="label">
              Sourceegory
            </label>
            <select
              //defaultValue="Pick a sourceegory"
              className="select w-full"
              id="sourceegory"
              name="sourceegory"
              value={incomeSource}
              onChange={handleIncomeSourceChange}
            >
              <option disabled={true}>Pick a source</option>
              {sources.map((source) => (
                <option key={source.id} value={source.id}>
                  {source.name}
                </option>
              ))}
            </select>
            <p
              id="sourceerror"
              className={`label text-error " ${sourceError ? "" : "hidden"}`}
            >
              required
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="taginput" className="label">
              Tags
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
              value={incomeComment}
              onChange={handleIncomeComment}
            />
          </div>
          <div className="space-x-2">
            <button
              type="button"
              className="btn btn-primary"
              onClick={saveIncome}
            >
              Save
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={doCancelDelete}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
