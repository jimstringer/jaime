// db.ts
import { Dexie, type EntityTable } from "dexie";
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
 * - Multi-entry indexes (*prefix) for array fields like tags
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
const db = new Dexie("JsBudgetDB") as Dexie & {
  categories: EntityTable<ICategory, "id">;
  expenses: EntityTable<IExpense, "id">;
  incomes: EntityTable<IIncome, "id">;
  sources: EntityTable<ISource, "id">;
  tagmetadata: EntityTable<ITagMetadata, "tag">;
  investments: EntityTable<IInvestment, "id">;
  investmentincome: EntityTable<IInvestmentIncome, "id">;
};

db.version(1).stores({
  // category name must be unique
  categories: "id, &name, parent_id, updated_at",
  // tags is a multi-entry index for efficient querying of transactions by tags
  expenses: "id, date, category_id, updated_at,[category_id+date], *tags",
  incomes: "id, date, source_id, updated_at, [source_id+date], *tags",
  sources: "id, &name, updated_at",
  tagmetadata: "tag, count, lastUsed",
});
db.version(2).stores({
  // category name must be unique
  categories: "id, &name, parent_id, updated_at",
  // tags is a multi-entry index for efficient querying of transactions by tags
  expenses: "id, date, category_id, updated_at,[category_id+date], *tags",
  incomes: "id, date, source_id, updated_at, [source_id+date], *tags",
  sources: "id, &name, updated_at",
  tagmetadata: "tag, count, lastUsed",
  investments: "id, invested_date, maturity_date, *tags",
  investmentincome: "id, date, *tags",
});

// Clear the entire database before importing new data. This is useful for testing or resetting the database.
export async function clearDatabase(): Promise<void> {
  await db.transaction("rw", db.tables, async () => {
    for (const table of db.tables) {
      await table.clear();
    }
  });
}

// Initialize the database with default data. Only runs on first creation of the database.
db.on("populate", async function () {
  db.categories.bulkAdd([
    {
      name: "Alcohol",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#EF4444", // Red
    },
    {
      name: "Gas",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#3B82F6", // Blue
    },
    {
      name: "Auto",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#10B981", // Green
    },
    {
      name: "Fees",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#F59E0B", // Amber
    },
    {
      name: "Beauty",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#8B5CF6", // Violet
    },
    {
      name: "Bell",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#EF4444", // Red
    },
    {
      name: "Family",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#10B981", // Green
    },
    {
      name: "Fishing",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#3B82F6", // Blue
    },
    {
      name: "Camping",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#F59E0B", // Amber
    },
    {
      name: "City Water",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#3B82F6", // Blue
    },
    {
      name: "Clothing",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#10B981", // Green
    },
    {
      name: "Dine Out",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#EF4444", // Red
    },
    {
      name: "Entertainment",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#8B5CF6", // Violet
    },
    {
      name: "Exercise",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "",
    },
    {
      name: "Grocery",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#F59E0B", // Amber
    },
    {
      name: "Health",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#EF4444", // Red
    },
    {
      name: "Holiday",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "#8B5CF6", // Violet
    },
    {
      name: "House",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "",
    },
    {
      name: "Hydro",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "",
    },
    {
      name: "Lotto",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "",
    },
    {
      name: "Misc",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "",
    },
    {
      name: "Taxes",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "",
    },
    {
      name: "Xmas",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: true,
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "",
    },
    {
      name: "UNKNOWN",
      id: nanoid(),
      parent_id: null,
      sort_order: 100,
      is_active: false, // only used in import from rxdb version of app
      updated_at: Date.now(),
      created_at: Date.now(),
      color: "",
    },
  ]);
  db.sources.bulkAdd([
    {
      name: "CPP",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "OAS",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "TIPS",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "WAGE",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "RIF",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "GIC",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "GST",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "CAI",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "TAX",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "OTHER",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
    {
      name: "INVESTMENT",
      id: nanoid(),
      updated_at: Date.now(),
      created_at: Date.now(),
      sort_order: 100,
      is_active: true,
    },
  ]);
});
// Auto-open database on module import
// Handles version migrations transparently
db.open()
  .then(() => {
    console.log("IndexedDB database opened successfully.");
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

export { db };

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

  await db.expenses.add(newExpense);

  // Update tag metadata
  for (const tag of expense.tags) {
    await updateTagMetadata(tag);
  }

  return id;
}

export async function updateExpense(
  id: string,
  updates: Partial<Omit<IExpense, "id" | "created_at">>,
): Promise<void> {
  const now = new Date().getTime();
  await db.expenses.update(id, { ...updates, updated_at: now });

  // Update tag metadata for new tags
  if (updates.tags) {
    for (const tag of updates.tags) {
      await updateTagMetadata(tag);
    }
  }
}

export async function deleteExpense(id: string): Promise<void> {
  await db.expenses.delete(id);
}

export async function getExpense(id: string): Promise<IExpense | undefined> {
  return await db.expenses.get(id);
}

// Returns all expenses ordered by date and time (descending)
export async function getAllExpenses(
  startDate?: string,
  endDate?: string,
): Promise<IExpense[]> {
  // Dexie compound sort (date+time):
  return await db.expenses
    .where("date")
    .between(startDate, endDate, true, true)
    .toArray();
}

export async function getExpensesByCategory(
  categoryId: string,
): Promise<IExpense[]> {
  return await db.expenses.where("category_id").equals(categoryId).toArray();
}

// Category CRUD operations
export async function addCategory(
  category: Omit<ICategory, "id" | "created_at" | "updated_at">,
): Promise<string> {
  const id = nanoid();
  const now = new Date().getTime();

  await db.categories.add({
    ...category,
    id,
    updated_at: now,
    created_at: now,
  });

  return id;
}

export async function updateCategory(
  id: string,
  updates: Partial<Omit<ICategory, "id" | "created_at">>,
): Promise<void> {
  const now = new Date().getTime();

  await db.categories.update(id, { ...updates, updated_at: now });
}

export async function deleteCategory(
  id: string,
  moveToCategory?: string,
): Promise<void> {
  let expenses: IExpense[];
  //Do not allow deleting if category has expenses and move not given
  expenses = await db.expenses.where("category").equals(id).toArray();
  if (expenses) {
    if (moveToCategory) {
      // Move all expenses to the target category
      for (const expense of expenses) {
        await db.expenses.update(expense.id, { category_id: moveToCategory });
      }
    } else {
      throw new Error("Cannot delete category with expenses without moving");
    }
  }

  await db.categories.delete(id);
}

export async function getCategory(id: string): Promise<ICategory | undefined> {
  return await db.categories.get(id);
}

export async function getAllCategories(): Promise<ICategory[]> {
  return await db.categories.orderBy("name").toArray();
}

export async function getCategoryByName(
  name: string,
): Promise<ICategory | undefined> {
  return await db.categories.where("name").equals(name).first();
}

// Tag operations
async function updateTagMetadata(tagin: string): Promise<void> {
  //Store all tags as uppercase
  const tag = tagin.toUpperCase();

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
}

export async function getAllTags(): Promise<ITagMetadata[]> {
  return await db.tagmetadata.orderBy("count").reverse().toArray();
}

export async function getTagSuggestions(
  limit: number = 100,
): Promise<string[]> {
  const tags = await db.tagmetadata
    .orderBy("count")
    .reverse()
    .limit(limit)
    .toArray();
  return tags.map((t) => t.tag);
}

// Get expenses count per category
export async function getCategoryExpenseCounts(): Promise<
  Record<string, number>
> {
  const expenses = await db.expenses.toArray();
  const counts: Record<string, number> = {};

  for (const expense of expenses) {
    counts[expense.category_id] = (counts[expense.category_id] || 0) + 1;
  }

  return counts;
}

// Get unique comments from past expenses
export async function getcommentSuggestions(
  searchQuery?: string,
  limit: number = 10,
): Promise<string[]> {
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
}

export async function deleteTag(tag: string): Promise<void> {
  // Remove tag from all expenses
  const expenses = await db.expenses.where("tags").equals(tag).toArray();
  for (const expense of expenses) {
    const updatedTags = expense.tags.filter((t) => t !== tag);
    await db.expenses.update(expense.id, { tags: updatedTags });
  }

  await db.tagmetadata.delete(tag);
}

export async function renameTag(oldTag: string, newTag: string): Promise<void> {
  const expenses = await db.expenses.where("tags").equals(oldTag).toArray();

  for (const expense of expenses) {
    const updatedTags = expense.tags.map((t) => (t === oldTag ? newTag : t));
    await db.expenses.update(expense.id, { tags: updatedTags });
  }

  const metadata = await db.tagmetadata.get(oldTag);
  if (metadata) {
    await db.tagmetadata.delete(oldTag);
    await db.tagmetadata.put({ ...metadata, tag: newTag });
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
  await db.incomes.delete(id);
}

export async function updateIncome(
  id: string,
  updates: Partial<Omit<IIncome, "id" | "created_at">>,
): Promise<void> {
  const now = new Date().getTime();
  await db.incomes.update(id, { ...updates, updated_at: now });

  // Update tag metadata for new tags
  if (updates.tags) {
    for (const tag of updates.tags) {
      await updateTagMetadata(tag);
    }
  }
}

export async function getIncome(id: string): Promise<IIncome | undefined> {
  return await db.incomes.get(id);
}

// Returns all incomes ordered by date and time (descending)
export async function getAllIncomes(
  startDate?: string,
  endDate?: string,
): Promise<IIncome[]> {
  // Dexie compound sort (date+time):
  return db.incomes
    .where("date")
    .between(startDate, endDate, true, true)
    .toArray();
}

export async function getIncomesBySource(sourceId: string): Promise<IIncome[]> {
  return await db.incomes.where("source_id").equals(sourceId).toArray();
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

  await db.incomes.add(newIncome);

  // Update tag metadata
  for (const tag of income.tags) {
    await updateTagMetadata(tag);
  }

  return id;
}

export async function getAllSources(): Promise<ISource[]> {
  return db.sources.toArray();
}

export async function updateSource(
  id: string,
  updates: Partial<Omit<ISource, "id" | "created_at">>,
): Promise<void> {
  await db.sources.update(id, updates);
}

export async function deleteSource(id: string): Promise<void> {
  let incomes: IIncome[];
  //Do not allow deleting if source has incomes
  incomes = await db.incomes.where("source_id").equals(id).toArray();
  if (incomes) {
    throw new Error("Cannot delete source with incomes");
  }

  await db.sources.delete(id);
}

export async function getSource(id: string): Promise<ISource | undefined> {
  return await db.sources.get(id);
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

  await db.sources.add(newSource);

  return id;
}

export async function getAllInvestments(
  startDate?: string,
  endDate?: string,
): Promise<IInvestment[]> {
  return db.investments
    .where("invested_date")
    .between(startDate, endDate, true, true)
    .toArray();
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
    tags: investment.tags,
    id,
    created_at: now,
    updated_at: now,
    rate_of_return: 0,
  };

  await db.investments.add(newInvestment);

  // Update tag metadata
  for (const tag of newInvestment.tags) {
    await updateTagMetadata(tag);
  }

  return id;
}

export async function updateInvestment(
  id: string,
  updates: Partial<Omit<IInvestment, "id" | "created_at">>,
): Promise<void> {
  const now = new Date().getTime();
  await db.investments.update(id, { ...updates, updated_at: now });

  // Update tag metadata
  if (updates.tags) {
    for (const tag of updates.tags) {
      await updateTagMetadata(tag);
    }
  }
}

export async function deleteInvestment(id: string): Promise<void> {
  await db.investments.delete(id);
}

export async function getInvestment(
  id: string,
): Promise<IInvestment | undefined> {
  return await db.investments.get(id);
}

export async function getInvestmentIncomes(
  startDate?: string,
  endDate?: string,
): Promise<IInvestmentIncome[]> {
  // Dexie docs say do not catch errors here but in component that calls
  return db.investmentincome
    .where("date")
    .between(startDate, endDate, true, true)
    .toArray();
}

export async function getInvestmentIncome(
  id: string,
): Promise<IInvestmentIncome | undefined> {
  return await db.investmentincome.get(id);
}

export async function deleteInvestmentIncome(id: string): Promise<void> {
  await db.investmentincome.delete(id);
}

export async function updateInvestmentIncome(
  id: string,
  updates: Partial<Omit<IInvestmentIncome, "id">>,
): Promise<void> {
  await db.investmentincome.update(id, { ...updates });

  // Update tag metadata
  if (updates.tags) {
    for (const tag of updates.tags) {
      await updateTagMetadata(tag);
    }
  }
}

export async function addInvestmentIncome(
  investment: Omit<IInvestmentIncome, "id">,
): Promise<string> {
  const id = nanoid();

  const newInvestment: IInvestmentIncome = {
    date: investment.date,
    amount: investment.amount,
    comment: investment.comment,
    taxible: investment.taxible,
    tags: investment.tags,
    id,
  };

  await db.investmentincome.add(newInvestment);

  // Update tag metadata
  for (const tag of newInvestment.tags) {
    await updateTagMetadata(tag);
  }

  return id;
}
