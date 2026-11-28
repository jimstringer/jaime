// db.ts
import { Dexie, type Table } from "dexie";
import { initDatabase } from "./populate";
import type {
  IExpense,
  ICategory,
  IIncome,
  ISource,
  ITagMetadata,
  IInvestment,
  IInvestmentIncome,
} from "../../types/jsbudgettypes";
import { nanoid } from "nanoid";
import logger, { LogType } from "dexie-logger";

// ============================================================================
// Dexie Database Class
// ============================================================================

/**
 * JsBudgetDB - IndexedDB database for offline-first functionality.
 *
 * Schema Design:
 * - Primary keys are always "id" except meta table (uses "key")
 * - Indexes define queryable fields (IndexedDB has no query optimizer)
 * - Compound indexes for efficient common query patterns
 * - Multi-entry indexes (*prefix) for array fields like tagged_user_ids
 *
 * Version Strategy:
 * - Start at version 1 with all tables
 * - Increment version for schema changes (add fields, modify indexes)
 * - Never remove fields (mark deprecated with comments)
 * - Always provide .upgrade() function with default values
 *
 * Auto-open:
 * - Database opens automatically on module import
 * - Handles migration between versions transparently
 *
 * @example
 * import { db } from '@/lib/dexie/db';
 *
 * // Add transaction
 * await db.transactions.add(transaction);
 *
 * // Query with index
 * const recent = await db.transactions
 *   .where('date')
 *   .above('2024-01-01')
 *   .limit(100)
 *   .toArray();
 */
/*
The ! indicates that these properties will be initialized before they are used,
 even though they are not assigned a value at the point of declaration.

This approach helps avoid TypeScript errors related to uninitialized properties while ensuring that the developer
 is responsible for assigning values to these properties before use.

 The stores method is how you define the indexes and constraints for each table in Dexie. 
 The string passed to stores defines the primary key and any indexes for that table.
*/
class JsBudgetDB extends Dexie {
  categories!: Table<ICategory, string>;
  expenses!: Table<IExpense, string>;
  incomes!: Table<IIncome, string>;
  sources!: Table<ISource, string>;
  tagmetadata!: Table<ITagMetadata, string>;
  investments!: Table<IInvestment, string>;
  investmentincome!: Table<IInvestmentIncome, string>;
  // Schema declaration:
  constructor() {
    super("JsBudgetDB");

    this.version(2).stores({
      // category name must be unique
      categories: "id, &name, parent_id, updated_at",
      // tags is a multi-entry index for efficient querying of transactions by tags
      expenses: "id, date, category_id, updated_at,[category_id+date], *tags",
      incomes: "id, date, source_id, updated_at, [source_id+date], *tags",
      sources: "id, &name, updated_at",
      tagmetadata: "tag, count, lastUsed",
      investments: "id, invested_date, maturity_date, updated_at",
      investmentincome: "id, date",
    });

    this.version(1).stores({
      // category name must be unique
      categories: "id, &name, parent_id, updated_at",
      // tags is a multi-entry index for efficient querying of transactions by tags
      expenses: "id, date, category_id, updated_at,[category_id+date], *tags",
      incomes: "id, date, source_id, updated_at, [source_id+date], *tags",
      sources: "id, &name, updated_at",
      tagmetadata: "tag, count, lastUsed",
    });
  }
}

// ============================================================================
// Singleton Instance & Auto-open
// ============================================================================

/**
 * Singleton database instance.
 * Automatically opens when imported.
 *
 * @example
 * import { db } from '@/lib/dexie/db';
 * await db.categories.add(newCategory);
 */
export const db = new JsBudgetDB();

// Auto-open database on module import
// Handles version migrations transparently
db.open()
  .then(() => {
    console.log("IndexedDB database opened successfully.");
    initDatabase()
      .then(() => {
        console.log("Database initialization complete.");
      })
      .catch((err) => {
        console.error("Failed to initialize database:", err);
        throw err; // Rethrow to prevent app from running with an unusable database
      });
  })
  .catch((err) => {
    console.error("Failed to open IndexedDB database:", err);
    throw err; // Rethrow to prevent app from running with an unusable database
  });

// Add the logger to Dexie for debugging purposes
db.use(
  logger({
    tableWhiteList: [
      "expenses",
      "categories",
      "incomes",
      "sources",
      "tagmetadata",
      "investments",
    ],
    //operationsWhiteList: ["mutate", "query"],
    logType: LogType.Minimal,
  }),
);

// Expense CRUD operations
export async function addExpense(
  expense: Omit<IExpense, "id" | "created_at" | "updated_at">,
): Promise<string> {
  const now = new Date().getTime();
  const id = nanoid();

  const newExpense: IExpense = {
    date: expense.date,
    amount: expense.amount,
    category_id: expense.category_id,
    comment: expense.comment,
    tags: expense.tags,
    id,
    created_at: now,
    updated_at: now,
  };

  try {
    await db.expenses.add(newExpense);
  } catch (error) {
    console.error("Error adding expense:", error);
    throw error;
  }

  // Update tag metadata
  for (const tag of expense.tags) {
    try {
      await updateTagMetadata(tag);
    } catch (error) {
      console.error("Error updating tag metadata:", error);
      throw error;
    }
  }

  return id;
}

export async function updateExpense(
  id: string,
  updates: Partial<Omit<IExpense, "id" | "created_at">>,
): Promise<void> {
  const now = new Date().getTime();
  try {
    await db.expenses.update(id, { ...updates, updated_at: now });
  } catch (error) {
    console.error("Error updating expense:", error);
    throw error;
  }

  // Update tag metadata for new tags
  if (updates.tags) {
    for (const tag of updates.tags) {
      try {
        await updateTagMetadata(tag);
      } catch (error) {
        console.error("Error updating tag metadata:", error);
        throw error;
      }
    }
  }
}

export async function deleteExpense(id: string): Promise<void> {
  try {
    await db.expenses.delete(id);
  } catch (error) {
    console.error("Error deleting expense:", error);
    throw error;
  }
}

export async function getExpense(id: string): Promise<IExpense | undefined> {
  try {
    return await db.expenses.get(id);
  } catch (error) {
    console.error("Error getting expense:", error);
    throw error;
  }
}

// Returns all expenses ordered by date and time (descending)
export async function getAllExpenses(
  startDate?: string,
  endDate?: string,
): Promise<IExpense[]> {
  try {
    // Dexie compound sort (date+time):
    return await db.expenses
      .where("date")
      .between(startDate, endDate, true, true)
      .toArray();
  } catch (error) {
    console.error("Error getting all expenses:", error);
    throw error;
  }
}

export async function getExpensesByCategory(
  categoryId: string,
): Promise<IExpense[]> {
  try {
    return await db.expenses.where("category_id").equals(categoryId).toArray();
  } catch (error) {
    console.error("Error getting expenses by category:", error);
    throw error;
  }
}

// Category CRUD operations
export async function addCategory(
  category: Omit<ICategory, "id" | "created_at" | "updated_at">,
): Promise<string> {
  const id = nanoid();
  const now = new Date().getTime();

  try {
    await db.categories.add({
      ...category,
      id,
      updated_at: now,
      created_at: now,
    });
  } catch (error) {
    console.error("Error adding category:", error);
    throw error;
  }

  return id;
}

export async function updateCategory(
  id: string,
  updates: Partial<Omit<ICategory, "id" | "created_at">>,
): Promise<void> {
  const now = new Date().getTime();

  try {
    await db.categories.update(id, { ...updates, updated_at: now });
  } catch (error) {
    console.error("Error updating category:", error);
    throw error;
  }
}

export async function deleteCategory(
  id: string,
  moveToCategory?: string,
): Promise<void> {

  let expenses:IExpense[];
  //Do not allow deleting if category has expenses and move not given
  try {
    expenses = await db.expenses.where("category").equals(id).toArray();
  } catch (error) {
    console.error("Error querying expenses for category:", error);
    throw error;
  }
  if (expenses) {
    if (moveToCategory) {
      // Move all expenses to the target category
      for (const expense of expenses) {
        try {
          await db.expenses.update(expense.id, { category_id: moveToCategory });
        } catch (error) {
          console.error("Error updating expense category:", error);
          throw error;
        }
      }
    } else {
      throw new Error("Cannot delete category with expenses without moving");
    }
  }

  try {
    await db.categories.delete(id);
  } catch (error) {
    console.error("Error deleting category:", error);
    throw error;
  }
}

export async function getCategory(id: string): Promise<ICategory | undefined> {
  try {
    return await db.categories.get(id);
  } catch (error) {
    console.error("Error getting category:", error);
    throw error;
  }
}

export async function getAllCategories(): Promise<ICategory[]> {
  try {
    return await db.categories.orderBy("name").toArray();
  } catch (error) {
    console.error("Error getting all categories:", error);
    throw error;
  }
}

export async function getCategoryByName(
  name: string,
): Promise<ICategory | undefined> {
  try {
    return await db.categories.where("name").equals(name).first();
  } catch (error) {
    console.error("Error getting category by name:", error);
    throw error;
  }
}

// Tag operations
async function updateTagMetadata(tagin: string): Promise<void> {
  //Store all tags as uppercase
  const tag = tagin.toUpperCase();

  try {
    const existing = await db.tagmetadata.get(tag);
    const now = new Date().toISOString();

    if (existing) {
      await db.tagmetadata.update(tag, {
        count: existing.count + 1,
        lastUsed: now,
      });
    } else {
      await db.tagmetadata.add({
        tag,
        count: 1,
        lastUsed: now,
      });
    }
  } catch (error) {
    console.error("Error updating tag metadata:", error);
    throw error;
  }
}

export async function getAllTags(): Promise<ITagMetadata[]> {
  try {
    return await db.tagmetadata.orderBy("count").reverse().toArray();
  } catch (error) {
    console.error("Error getting all tags:", error);
    throw error;
  }
}

export async function getTagSuggestions(
  limit: number = 100,
): Promise<string[]> {
  try {
    const tags = await db.tagmetadata
      .orderBy("count")
      .reverse()
      .limit(limit)
      .toArray();
    return tags.map((t) => t.tag);
  } catch (error) {
    console.error("Error getting tag suggestions:", error);
    throw error;
  }
}

// Get expenses count per category
export async function getCategoryExpenseCounts(): Promise<
  Record<string, number>
> {
  try {
    const expenses = await db.expenses.toArray();
    const counts: Record<string, number> = {};

    for (const expense of expenses) {
      counts[expense.category_id] = (counts[expense.category_id] || 0) + 1;
    }

    return counts;
  } catch (error) {
    console.error("Error getting category expense counts:", error);
    throw error;
  }
}

// Get unique comments from past expenses
export async function getcommentSuggestions(
  searchQuery?: string,
  limit: number = 10,
): Promise<string[]> {
  try {
    const expenses = await db.expenses.orderBy("[date]").reverse().toArray();

    // Filter expenses with non-empty comments
    const comments = expenses
      .filter((e) => e.comment && e.comment.trim() !== "")
      .map((e) => e.comment!.trim());

    // Get unique comments
    const uniquecomments = Array.from(new Set(comments));

    // Filter by search query if provided (case-insensitive, contains match)
    const filtered = searchQuery
      ? uniquecomments.filter((desc) =>
          desc.toLowerCase().includes(searchQuery.toLowerCase()),
        )
      : uniquecomments;

    // Return limited results
    return filtered.slice(0, limit);
  } catch (error) {
    console.error("Error getting comment suggestions:", error);
    throw error;
  }
}

export async function deleteTag(tag: string): Promise<void> {
  // Remove tag from all expenses
  const expenses = await db.expenses.where("tags").equals(tag).toArray();
  try {
    for (const expense of expenses) {
      const updatedTags = expense.tags.filter((t) => t !== tag);
      await db.expenses.update(expense.id, { tags: updatedTags });
    }
  } catch (error) {
    console.error("Error updating expenses for tag delete:", error);
    throw error;
  }

  try {
    await db.tagmetadata.delete(tag);
  } catch (error) {
    console.error("Error deleting tag metadata:", error);
    throw error;
  }
}

export async function renameTag(oldTag: string, newTag: string): Promise<void> {
  const expenses = await db.expenses.where("tags").equals(oldTag).toArray();

  for (const expense of expenses) {
    const updatedTags = expense.tags.map((t) => (t === oldTag ? newTag : t));
    try {
      await db.expenses.update(expense.id, { tags: updatedTags });
    } catch (error) {
      console.error("Error updating expense tag:", error);
      throw error;
    }
  }

  try {
    const metadata = await db.tagmetadata.get(oldTag);
    if (metadata) {
      await db.tagmetadata.delete(oldTag);
      await db.tagmetadata.put({ ...metadata, tag: newTag });
    }
  } catch (error) {
    console.error("Error updating tag metadata:", error);
    throw error;
  }
}

// Export all data
export async function exportAllData(): Promise<{
  expenses: IExpense[];
  categories: ICategory[];
}> {
  const expenses = await db.expenses.toArray();
  const categories = await db.categories.toArray();
  return { expenses, categories };
}

// Import data
export async function importData(data: {
  expenses: IExpense[];
  categories: ICategory[];
}): Promise<void> {
  await db.transaction(
    "rw",
    [db.expenses, db.categories, db.tagmetadata],
    async () => {
      // Clear existing data
      await db.expenses.clear();
      await db.categories.clear();
      await db.tagmetadata.clear();

      // Import categories
      await db.categories.bulkAdd(data.categories);

      // Import expenses and rebuild tag metadata
      await db.expenses.bulkAdd(data.expenses);

      // Rebuild tag metadata
      const tagCounts: Record<string, number> = {};
      for (const expense of data.expenses) {
        for (const tag of expense.tags) {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        }
      }

      const now = new Date().toISOString();
      const tagMetadata: ITagMetadata[] = Object.entries(tagCounts).map(
        ([tag, count]) => ({
          tag,
          count,
          lastUsed: now,
        }),
      );

      await db.tagmetadata.bulkAdd(tagMetadata);
    },
  );
}

export async function deleteIncome(id: string): Promise<void> {
  try {
    await db.incomes.delete(id);
  } catch (error) {
    console.error("Error deleting income:", error);
    throw error;
  }
}

export async function updateIncome(
  id: string,
  updates: Partial<Omit<IIncome, "id" | "created_at">>,
): Promise<void> {
  const now = new Date().getTime();
  try {
    await db.incomes.update(id, { ...updates, updated_at: now });

    // Update tag metadata for new tags
    if (updates.tags) {
      for (const tag of updates.tags) {
        try {
          await updateTagMetadata(tag);
        } catch (error) {
          console.error("Error updating tag metadata:", error);
          throw error;
        }
      }
    }
  } catch (error) {
    console.error("Error updating income:", error);
    throw error;
  }
}

export async function getIncome(id: string): Promise<IIncome | undefined> {
  try {
    return await db.incomes.get(id);
  } catch (error) {
    console.error("Error getting income:", error);
    throw error;
  }
}

// Returns all incomes ordered by date and time (descending)
export async function getAllIncomes(
  startDate?: string,
  endDate?: string,
): Promise<IIncome[]> {
  try {
    // Dexie compound sort (date+time):
    return db.incomes
      .where("date")
      .between(startDate, endDate, true, true)
      .toArray();
  } catch (error) {
    console.error("Error fetching all incomes:", error);
    throw error;
  }
}

export async function getIncomesBySource(sourceId: string): Promise<IIncome[]> {
  try {
    return await db.incomes.where("source_id").equals(sourceId).toArray();
  } catch (error) {
    console.error("Error fetching incomes by source:", error);
    throw error;
  }
}

export async function addIncome(
  income: Omit<IIncome, "id" | "created_at" | "updated_at">,
): Promise<string> {
  const now = new Date().getTime();
  const id = nanoid();

  const newIncome: IIncome = {
    date: income.date,
    amount: income.amount,
    source_id: income.source_id,
    comment: income.comment,
    tags: income.tags,
    id,
    created_at: now,
    updated_at: now,
  };

  try {
    await db.incomes.add(newIncome);
  } catch (error) {
    console.error("Error adding income:", error);
    throw error;
  }

  // Update tag metadata
  for (const tag of income.tags) {
    try {
      await updateTagMetadata(tag);
    } catch (error) {
      console.error("Error updating tag metadata:", error);
      throw error;
    }
  }

  return id;
}

export async function getAllSources(): Promise<ISource[]> {
  try {
    return db.sources.toArray();
  } catch (error) {
    console.error("Error getting all sources:", error);
    throw error;
  }
}

export async function updateSource(
  id: string,
  updates: Partial<Omit<ISource, "id" | "created_at">>,
): Promise<void> {
  try {
    await db.sources.update(id, updates);
  } catch (error) {
    console.error("Error updating source:", error);
    throw error;
  }
}

export async function deleteSource(id: string): Promise<void> {

  let incomes: IIncome[];
  //Do not allow deleting if source has incomes
  try {
    incomes = await db.incomes.where("source_id").equals(id).toArray();
  } catch (error) {
    console.error("Error querying incomes for source:", error);
    throw error;
  }
  if (incomes) {
    throw new Error("Cannot delete source with incomes");
  }

  try {
    await db.sources.delete(id);
  } catch (error) {
    console.error("Error deleting source:", error);
    throw error;
  }
}

export async function getSource(id: string): Promise<ISource | undefined> {
  try {
    return await db.sources.get(id);
  } catch (error) {
    console.error("Error getting source:", error);
    throw error;
  }
}

export async function addSource(
  source: Omit<ISource, "id" | "created_at" | "updated_at">,
): Promise<string> {
  const id = nanoid();
  const now = new Date().getTime();

  const newSource: ISource = {
    ...source,
    id: id,
    updated_at: now,
    created_at: now,
  };

  try {
    await db.sources.add(newSource);
  } catch (error) {
    console.error("Error adding source:", error);
    throw error;
  }

  return id;
}

export async function getAllInvestments(
  startDate?: string,
  endDate?: string,
): Promise<IInvestment[]> {
  try {
    return db.investments
      .where("invested_date")
      .between(startDate, endDate, true, true)
      .toArray();
  } catch (error) {
    console.error("Error getting all investments:", error);
    throw error;
  }
}

export async function addInvestment(
  investment: Omit<IInvestment, "id" | "created_at" | "updated_at">,
): Promise<string> {
  const now = new Date().getTime();
  const id = nanoid();

  const newInvestment: IInvestment = {
    invested_date: investment.invested_date,
    maturity_date: investment.maturity_date,
    invested_amount: investment.invested_amount,
    current_amount: investment.current_amount,
    matured_amount: investment.matured_amount,
    type: investment.type,
    institution: investment.institution,
    comment: investment.comment,
    taxible: investment.taxible,
    owner: investment.owner,
    id,
    created_at: now,
    updated_at: now,
    rate_of_return: 0,
  };

  try {
    await db.investments.add(newInvestment);
  } catch (error) {
    console.error("Error adding investment:", error);
    throw error;
  }

  return id;
}

export async function updateInvestment(
  id: string,
  updates: Partial<Omit<IInvestment, "id" | "created_at">>,
): Promise<void> {
  const now = new Date().getTime();
  try {
    await db.investments.update(id, { ...updates, updated_at: now });
  } catch (error) {
    console.error("Error updating investment:", error);
    throw error;
  }
}

export async function deleteInvestment(id: string): Promise<void> {
  try {
    await db.investments.delete(id);
  } catch (error) {
    console.error("Error deleting investment:", error);
    throw error;
  }
}

export async function getInvestment(
  id: string,
): Promise<IInvestment | undefined> {
  try {
    return await db.investments.get(id);
  } catch (error) {
    console.error("Error getting investment:", error);
    throw error;
  }
}
