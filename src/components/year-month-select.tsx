// Display selects for Year(next year to past 9 ) and Month
// Should have a start year in user settings or query db for earliest year
interface YearMonthSelectProps {
  setYear: React.Dispatch<React.SetStateAction<number>>;
  setMonth: React.Dispatch<React.SetStateAction<number>>;
  year: number;   // default year
  month: number; //default month
  currentYear: number;

}


export const YearMonthSelect = (props: YearMonthSelectProps) => {

    const handleMonthChange = (event: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>) => {

        props.setMonth(parseInt(event.target.value));
    }

    function handleYearChange(event: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>): void {
        props.setYear(parseInt(event.target.value));
    }

    return (
        <div className='join'>
            <select
                defaultValue={props.year.toString()}
                className="select select-primary join-item w-40"
                onChange={handleYearChange}
            >
                {Array.from({ length: 10 }, (_, index) => (
                <option
                    key={index}
                    value={(props.currentYear - (index - 1)).toString()}
                >
                    {props.currentYear - (index - 1)}
                </option>
                ))}
            </select>
            <select
                defaultValue={props.month.toString()}
                className="select select-primary join-item w-40"
                onChange={handleMonthChange}
            >
                {Array.from({ length: 12 }, (_, index) => (
                <option key={index} value={(index + 1).toString()}>
                    {new Date(0, index).toLocaleString("default", {
                    month: "long",
                    })}
                </option>
                ))}
            </select>
      
        </div>
    )
};

