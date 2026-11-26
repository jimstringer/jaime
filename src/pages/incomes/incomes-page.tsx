/*

  IncomesPage.tsx
    The Root of the Incomes pages. Has a outlet for the nested routes.
    ListIncomes.tsx, EditIncome.tsx(where you can edit or delete), NewIncome.tsx
    The list is the default route and is redirected to when a income is added or edited

*/

import { Outlet } from 'react-router';

export const IncomesPage = () => {

  return (
    <div className="container mx-auto">
      <Outlet />
    </div>
  );
};
