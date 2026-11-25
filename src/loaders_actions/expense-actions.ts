import { type ActionFunctionArgs, redirect } from 'react-router';
import { addExpense, deleteExpense, updateExpense } from '../lib/dexie/db';
import type { IExpense } from '../types/jsbudgettypes';
import { toast } from 'sonner';

export const expenseDeleteAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const id = formData.get('id');
  await deleteExpense(id as string);
  toast.success(`Deleted expense: ${id}`);
  //console.log(`Deleted expense: ${id}`);
  return redirect(`/expenses`);
}; 

export const expenseEditActions = async ({ request }: ActionFunctionArgs) => {
  //const formData = await request.formData();
  const formData = await request.json();
  const method = request.method.toUpperCase();

  const handlers: Record<string, () => Promise<Response | null>> = {
    DELETE: async () => {
      const id = formData.get('id') as string;
      await deleteExpense(id);
      toast.success(`Expense deleted: ${id}`);
      return redirect('/expenses');
    },
    PATCH: async () => {
      const id = formData.id as string;
      const updates = {
        date: formData.date as string,
        amount: formData.amount as unknown as number,
        category_id: formData.category_id as string,
        comment: formData.comment as string,
        tags: formData.tags as string[],
      };
      await updateExpense(id, updates);
      toast.success('Expense updated');
      return redirect('/expenses');
    },
  };

  if (handlers[method]) {
    return handlers[method]();
  }

  return null;
};

export const newExpenseAction = async ({ request }: ActionFunctionArgs) => {
  //const formData = await request.formData();
  //changed to json to allow for multiple expenses and tags array
  const formData = await request.json();
  const method = request.method.toUpperCase();

  const handlers: Record<string, () => Promise<Response | { error: string }>> = {
    POST: async () => {
      const newExpense: Omit<IExpense, 'id' | 'created_at' | 'updated_at'> = {
        date: formData.date as string,
        amount: formData.amount as unknown as number,
        category_id: formData.category_id as string,
        comment: formData.comment as string,
        tags: formData.tags as string[],
      };
      const id = await addExpense(newExpense);
      toast.success(`Expense added: ${id}`);
      return redirect(`/expenses`);
    },
  };

  if (handlers[method]) {
    return handlers[method]();
  }

  return null;
};

// Split expense action takes a POST request json data with one or more expenses
// This is used when you have a receipt with multiple categories to split
export const splitExpenseAction = async ({ request }: ActionFunctionArgs) => {
  //const formData = await request.formData();
  const formData = await request.json(); // may be multiple expenses
  const method = request.method.toUpperCase();

  const handlers: Record<string, () => Promise<Response | { error: string }>> = {
    POST: async () => {
      // need to loop through and add each expense
      formData.forEach(async (expense: Omit<IExpense, 'id' | 'created_at' | 'updated_at'>) => {
        const newExpense: Omit<IExpense, 'id' | 'created_at' | 'updated_at'> = {
          date: expense.date as string, //formData.get('date') as string,
          amount: expense.amount as unknown as number, // formData.get('amount') as unknown as number,
          category_id: expense.category_id as string, // formData.get('category_id') as string,
          comment: expense.comment as string, // formData.get('comment') as string,
          tags: expense.tags as string[], // formData.getAll('tags') as string[],
        };
        await addExpense(newExpense);
      });
      toast.success(`Expenses added: ${formData.length}`);
      return redirect(`/expenses`);
    },
  };

  if (handlers[method]) {
    return handlers[method]();
  }

  return null;
};
