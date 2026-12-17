export const About = () => {
  const url = window.location.origin;
  return (
    <div className="flex flex-col">
      <p className="">You loaded app from: {url}</p>
      <p>
        App to record expenses and income. The easiest way to use this is to
        always ask for receipts and enter the expense when you get home. If you
        don't get a receipt you can quickly enter it on the go.
      </p>
      <p>
        Use tags to allow filtering expenses and income. For example if you own
        a F150 and Ranger when you enter a gas receipt add a tag for the
        vehicle. You can then search and see how much you spent on gas for the
        F150. For Income tag who it was from if you want to compare incomes by
        person.
      </p>
      <p>
        Buying stuff at a place like costco is a pain to enter as the receipt
        usually contains more than 1 category of expences. 
      </p>
    </div>
  );
};
