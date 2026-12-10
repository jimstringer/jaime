import { useState, type KeyboardEvent, type ChangeEvent } from "react";
import TagComplete from "../../components/tagcomplete";
import type { ISource, IIncomeFormData } from "../../types/jsbudgettypes";
import { useNavigate, useRouteLoaderData } from "react-router";
import { addIncome } from "../../lib/dexie/db";

const initDate = new Date().toISOString().split("T")[0];

export const AddIncome = () => {

  const { sources, tagsuggestions } = useRouteLoaderData("incomes-root") as {
    sources: ISource[];
    tagsuggestions: string[];
  };
  const [error, setError] = useState<string>("");
  const [tags, setTags] = useState<string[]>([]);
  const [IncomeDate, setIncomeDate] = useState<string>(initDate);
  const [dateError, setDateError] = useState<boolean>(false);
  const [IncomeAmount, setIncomeAmount] = useState<string>("");
  const [amountError, setAmountError] = useState<boolean>(false);
  const [IncomeSource, setIncomeSource] = useState<string>("Pick a source");
  const [sourceError, setSourceError] = useState<boolean>(false);
  const [IncomeComment, setIncomeComment] = useState<string>("");

  let navigate = useNavigate();

  function handleKeydown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === "Enter") {
      // do nothing for now
      //event.preventDefault;
    }
  }

  async function saveIncome() {
    var valid = true;
    // validate there is a amount and source and date
    const re = new RegExp(/^\d{4}-\d{2}-\d{2}$/);
    if (!re.test(IncomeDate)) {
      setDateError(true); // this should never happen as input only allows date
      valid = false;
    }
    const amount = Math.trunc(Number(IncomeAmount) * 100); // convert to cents
    if (amount == 0) {
      valid = false;
      setAmountError(true);
    }

    if (IncomeSource === "Pick a source") {
      setSourceError(true);
    }

    if (valid) {
      // Save Income to dexie
      const income: IIncomeFormData = {
        date: IncomeDate,
        amount: Math.trunc(Number(IncomeAmount) * 100), // convert to cents
        source_id: IncomeSource,
        comment: IncomeComment,
        tags: tags,
      };
      try {
        await addIncome(income);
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
          <h1 className="card-title">Enter Income</h1>
          <p className="text-base-content/70">Record your income.</p>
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
              value={IncomeDate}
              onChange={handleDateChange}
              required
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
              value={IncomeAmount}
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
            <label htmlFor="source" className="label">
              source
            </label>
            <select
              //defaultValue="Pick a source"
              className="select w-full"
              id="source"
              name="source"
              value={IncomeSource}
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
              id="caterror"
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
              value={IncomeComment}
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
