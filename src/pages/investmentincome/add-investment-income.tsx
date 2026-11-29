import { useState } from "react";
import { useNavigate } from "react-router";

export const AddInvestmentIncome = () => {
  const [validationError, setValidationError] = useState(false);
  const [validationErrorMsg, setValidationErrorMsg] = useState('');
  const [investedOn, setInvestedOn] = useState(''); //date string YYYY-mm-dd
  
  let navigate = useNavigate();

  async function saveInvestment() {
    setValidationError(false);
    setValidationErrorMsg('');
    // Do validation here
    // const valid = doValidation();
  }

  function doCancelDelete(): void {
    navigate('/investmentincome');
  }

  return (
    <div className="flex flex-col">
      <h1 className="mb-4 text-2xl font-bold">Add Investment</h1>
      <p
        id="validationerror"
        className={`text-error " ${validationError ? "" : "hidden"}`}
      >
        {validationErrorMsg}
      </p>
      <div className="space-y-2">
        <label htmlFor="date" className="label">
          Invested On
        </label>
        <input
          type="date"
          id="date"
          name="date"
          className="input w-full"
          value={investedOn}
          onChange={(event) => setInvestedOn(event.target.value)}
        />
      </div>
      <div className="space-x-2">
        <button
          type="button"
          className="btn btn-primary"
          onClick={saveInvestment}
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
  );
};
