import { nanoid } from 'nanoid';
import { useState } from 'react';
import BackupJson from '../../../data/rxdbbackup.json';
import { db } from '../../lib/dexie/db';
import type { ICategory, IExpense, IIncome, ITagMetadata } from '../../types/jsbudgettypes';

interface ExpenseRxDbType {
  id: string;
  amount: number;
  date: string;
  category_id: string;
  comment: string;
  for_who: string;
  created_at: number;
  updated_at: number;
  _deleted: boolean;
  _meta: { lwt: number };
}

interface IncomeRxDbType {
  id: string;
  amount: number;
  date: string;
  source_id: string;
  comment: string;
  from_who: string;
  created_at: number;
  updated_at: number;
  _deleted: boolean;
  _meta: { lwt: number };
}

export default function ImportRxDB() {
  const [importing, setImporting] = useState(false);

  function getCatid(cats: ICategory[], expense: ExpenseRxDbType) {
    let cat = cats.find((c) => c.name.toLowerCase() === expense.category_id.toLowerCase());
    if (cat) {
      return cat.id;
    } else {
      cat = cats.find((c) => c.name === "UNKNOWN");
      if (cat) {
        return cat.id;
      } else {
        return "unkowncatid"
      }

    }
  }

  const saveToDexie = async () => {
    setImporting(true);
    //delete all existing expenses and incomes and tags in dexie before importing
    await db.expenses.toCollection().delete();
    await db.incomes.toCollection().delete();
    await db.tagmetadata.toCollection().delete();

    const categories = await db.categories.toArray();
    const sources = await db.sources.toArray();

    try {
      const expenses = BackupJson.collections.find((c) => c.name === 'expenses')
        ?.docs as ExpenseRxDbType[];

      if (!expenses) throw new Error('No expenses found in backup');

      const expensesToAdd: IExpense[] = expenses.map((expense: ExpenseRxDbType) => {
        //get the tags from the for_who field and comments
        const expenseTags = [];
        if (expense.for_who) {
          switch (expense.for_who) {
            case 'BOTH':
              //expenseTags.push('EVE', 'JIM');
              break;
            case 'EVE':
              expenseTags.push('EVE');
              break;
            case 'JIM':
              expenseTags.push('JIM');
              break;
            default:
          }
        }
        if (expense.comment) {
          // Simple tag extraction - you might want to improve this logic
          const commentTags = expense.comment.toLowerCase().split(' ');
          if (commentTags) {
            commentTags.map((t) => {
              if (t === 'emily') expenseTags.push('EMILY');
              if (t === 'ethan') expenseTags.push('ETHAN');
              if (t === 'juliet') expenseTags.push('JULIET');
              if (t === 'jorden') expenseTags.push('JORDEN');
              if (t === 'jessica') expenseTags.push('JESSICA');
              if (t === 'jaime') expenseTags.push('JAIME');
              if (t === 'diana') expenseTags.push('DIANA');
              if (t === 'jason') expenseTags.push('JASON');
              if (t === 'marc') expenseTags.push('MARC');
              if (t === 'f150') expenseTags.push('F150');
              if (t === 'ranger') expenseTags.push('RANGER');
            });
          }
        }

        

        return {
          id: nanoid(),
          amount: expense.amount,
          date: expense.date,
          category_id: getCatid(categories,expense),
          comment: expense.comment,
          tags: expenseTags,
          created_at: expense.created_at,
          updated_at: expense.updated_at,
        };
      });

      const incomes = BackupJson.collections.find((c) => c.name === 'incomes')
        ?.docs as IncomeRxDbType[];
      if (!incomes) throw new Error('No incomes found in backup');
      const incomesToAdd: IIncome[] = incomes.map((income: IncomeRxDbType) => {
        //get the tags from the from_who field and comments
        const incomeTags = [];
        if (income.from_who) {
          incomeTags.push(
            income.from_who[0].toUpperCase() + income.from_who.slice(1).toLowerCase()
          );
        }
        if (income.comment) {
          // Simple tag extraction - you might want to improve this logic
          const commentTags = income.comment.match(/#(\w+)/g);
          if (commentTags) {
            incomeTags.push(...commentTags.map((t) => t.slice(1)));
          }
        }

        return {
          id: nanoid(),
          amount: income.amount,
          date: income.date,
          source_id:
            sources.find((s) => s.name === income.source_id.toUpperCase())?.id || income.source_id,
          comment: income.comment,
          tags: incomeTags,
          created_at: income.created_at,
          updated_at: income.updated_at,
        };
      });

      // Rebuild tag metadata
      const tagCounts: Record<string, number> = {};
      for (const expense of expensesToAdd) {
        for (const tag of expense.tags) {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        }
      }

      const now = new Date().toISOString();
      const tagMetadata: ITagMetadata[] = Object.entries(tagCounts).map(([tag, count]) => ({
        tag,
        count,
        lastUsed: now,
      }));

      await db.transaction('rw', db.expenses, db.incomes, db.tagmetadata, async () => {
        await db.expenses.bulkAdd(expensesToAdd);
        await db.incomes.bulkAdd(incomesToAdd);
        await db.tagmetadata.bulkPut(tagMetadata);
      });

      alert('Import successful!');
    } catch (error) {
      console.error('Error importing data:', error);
      alert('Import failed. Check console for details.');
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Import Backup</h1>
      <p className="text-muted-foreground mb-4">
        This will import data from a backup JSON file. It will replace all existing data in the app.
        Make sure to backup your current data before proceeding. YOU NEED TO CREATE A BACKUP FIRST
        AND PLACE IT IN THE data FOLDER AS rxdbbackup.json. This is just for importing from the old
        RxDB version of the app. It will not work with the Dexie.js version of the app. This will be
        removed in the future once I am happy with the Dexie.js version.
      </p>
      <div className="bg-grey-lighter flex h-screen w-full items-center justify-center">
        {importing && <p className="text-red-500">Importing...</p>}
        <button
          onClick={saveToDexie}
          className={`border-2 border-solid bg-amber-500 ${
            importing ? 'cursor-not-allowed opacity-50' : ''
          }`}
        >
          Import
        </button>
      </div>
    </div>
  );
}
