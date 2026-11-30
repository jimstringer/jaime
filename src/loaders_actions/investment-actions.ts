import { addInvestment, deleteInvestment, updateInvestment } from '../lib/dexie/db';
import type { IInvestment } from '../types/jsbudgettypes';
import { type ActionFunctionArgs, redirect } from 'react-router';
import { toast } from 'sonner';

export const investmentDeleteAction = async ({ request }: ActionFunctionArgs) => {
  //const formData = await request.formData();
  const formData = await request.json();
  const method = request.method.toUpperCase();

  if (method === 'POST') {
    const id = formData.id as string;
    await deleteInvestment(id);
    toast.success(`Investment deleted: ${id}`);
    return redirect('/investments');
  }

  return null;
};

export const investmentUpdateAction = async ({ request }: ActionFunctionArgs) => {
  //const formData = await request.formData();
  const formData = await request.json();
  const method = request.method.toUpperCase();

  if (method === 'PATCH') {
    const id = formData.id as string;
    const updates = {
      invested_date: formData.invested_date as string,
      maturity_date: formData.maturity_date as string,
      invested_amount: formData.invested_amount as unknown as number,
      current_amount: formData.current_amount as unknown as number,
      matured_amount: formData.matured_amount as unknown as number,
    };
    await updateInvestment(id, updates);
    toast.success('Investment updated');
    return redirect('/investments');
  }

  return null;
};

export const newInvestmentAction = async ({ request }: ActionFunctionArgs) => {
  //const formData = await request.formData();
  const formData = await request.json();
  const method = request.method.toUpperCase();

  if (method === 'POST') {
    const newInvestment: Omit<IInvestment, 'id' | 'created_at' | 'updated_at'> = {
      rate_of_return: formData.rate_of_return as unknown as number,
      type: formData.type as string,
      institution: formData.institution as string,
      comment: formData.comment as string,
      taxible: formData.taxible as unknown as boolean,
      invested_date: formData.invested_date as string,
      maturity_date: formData.maturity_date as string,
      invested_amount: formData.invested_amount as unknown as number,
      current_amount: formData.current_amount as unknown as number,
      matured_amount: formData.matured_amount as unknown as number,
      tags: formData.tags as unknown as string[],
    };
    const id = await addInvestment(newInvestment);
    toast.success(`Investment added: ${id}`);
    return redirect(`/investments`);
  }

  return null;
};
