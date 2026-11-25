import { type ActionFunctionArgs, redirect } from 'react-router';
import { addIncome, deleteIncome, updateIncome } from '../lib/dexie/db';
import type { IIncome } from '../types/jsbudgettypes';
//import { IncomeFormData } from '@/pages/Income-form';
import { toast } from 'sonner';

export const incomeDeleteAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const id = formData.get('id');
  await deleteIncome(id as string);
  toast.success(`Deleted income: ${id}`);
  //console.log(`Deleted income: ${id}`);
  return redirect(`/incomes`);
}; 

export const incomeEditActions = async ({ request }: ActionFunctionArgs) => {
  //const formData = await request.formData();
  const formData = await request.json();
  const method = request.method.toUpperCase();

  const handlers: Record<string, () => Promise<Response | null>> = {
    DELETE: async () => {
      const id = formData.get('id') as string;
      await deleteIncome(id);
      toast.success(`Income deleted: ${id}`);
      return redirect('/incomes');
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
      await updateIncome(id, updates);
      toast.success('Income updated');
      return redirect('/incomes');
    },
  };

  if (handlers[method]) {
    return handlers[method]();
  }

  return null;
};

export const newIncomeAction = async ({ request }: ActionFunctionArgs) => {
  //const formData = await request.formData();
  //changed to json to allow for multiple incomes and tags array
  const formData = await request.json();
  const method = request.method.toUpperCase();

  const handlers: Record<string, () => Promise<Response | { error: string }>> = {
    POST: async () => {
      const newIncome: Omit<IIncome, 'id' | 'created_at' | 'updated_at'> = {
        date: formData.date as string,
        amount: formData.amount as unknown as number,
        source_id: formData.source_id as string,
        comment: formData.comment as string,
        tags: formData.tags as string[],
      };
      const id = await addIncome(newIncome);
      toast.success(`Income added: ${id}`);
      return redirect(`/incomes`);
    },
  };

  if (handlers[method]) {
    return handlers[method]();
  }

  return null;
};

