import type { LoaderFunctionArgs } from "react-router";

export async function recurringMiddleware({ request }: LoaderFunctionArgs, next: () => Promise<unknown>) {
  console.log(request.method, request.url);
  // You can add any logic here that you want to run before the route's loader or action is called.
  // see if there are any recurring expenses that need to be added for today, if so add them to the db
  // const recurringExpenses = await getRecurringExpensesForToday();
  // if (recurringExpenses.length > 0) {
  //   for (const expense of recurringExpenses) {
  //     await addExpense(expense);
  //   }
  // }

  // see if there are any recurring incomes that need to be added for today, if so add them to the db
  // const recurringIncomes = await getRecurringIncomesForToday();
  // if (recurringIncomes.length > 0) {
  //   for (const income of recurringIncomes) {
  //     await addIncome(income);
  //   }
  // }
  await next();
  
  console.log(`Finished ${request.method} ${request.url}`);
}
