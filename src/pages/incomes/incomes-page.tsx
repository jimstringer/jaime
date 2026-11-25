/*

  IncomesPage.tsx
    The Root of the Incomes pages. Has a outlet for the nested routes.
    ListIncomes.tsx, EditIncome.tsx(where you can edit or delete), NewIncome.tsx
    The list is the default route and is redirected to when a income is added or edited

*/

import { Outlet } from 'react-router';

export const IncomesPage = () => {
  /* const incomes = useLoaderData();

  const handleDelete = async (id: string) => {
    //await deleteIncome(id);
    console.log(`Deleted income: ${id}`);
  };

  const handleEdit = async (id: string) => {
    console.log(`Edit income: ${id}`);
  }; */

  return (
    <div className="container mx-auto">
      <Outlet />
    </div>
  );
};
