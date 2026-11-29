/*
  ExpensesPage.tsx
    The Root of the Expenses pages. Has a outlet for the nested routes.
    expenses.tsx, edit-expense.tsx(where you can edit or delete), add-expense.tsx
    The list is the default route and is redirected to when a expense is added or edited
*/

import { Outlet } from 'react-router';
import { AppErrorBoundary } from '../../components/app-error-boundary';

export const InvestmentIncomePage = () => {

  return (
    <div className="container w-full justify-center mx-auto">
      <AppErrorBoundary>
        <Outlet />
      </AppErrorBoundary>
    </div>
  );
};
