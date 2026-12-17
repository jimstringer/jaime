//All types for the app defined here

// Database tables

// How do I query for recurring transactions?
// I need to know the next occurrence date and the frequency.
// If the next occurrence date is today or earlier,
// then I need to add it to the db and update the next occurrence date based on the frequency.
export interface IRecurringTransaction {
  id: string;
  type: "income" | "expense" | "investment";
  amount: number; // in cents to avoid floating point issues
  date: string; // ISO date string (e.g., "2024-01-01")
  category_id?: string; // only for expenses
  source_id?: string; // only for incomes
  comment: string;
  tags: string[];
  frequency: "daily" | "weekly" | "monthly" | "yearly";
  next_occurrence: string; // ISO date string (e.g., "2024-01-01")
  updated_at: number; //timestamp
  created_at: number; //timestamp
}

export interface ICategory {
  id: string;
  name: string;
  parent_id: string | null; // For hierarchical categories (optional) null for parent categories
  color: string;
  sort_order: number;
  is_active: boolean;
  updated_at: number;
  created_at: number;
}

export interface IExpense {
  id: string;
  amount: number; // in cents to avoid floating point issues
  date: string; // ISO date string (e.g., "2024-01-01")
  category_id: string;
  comment: string;
  tags: string[];
  //attachment?: string; // base64 encoded image
  updated_at: number; //timestamp
  created_at: number; //timestamp
}

export interface IIncome {
  id: string;
  amount: number; // in cents to avoid floating point issues
  date: string; // ISO date string (e.g., "2024-01-01")
  source_id: string;
  comment: string;
  tags: string[]; // could be from multiple people (e.g., shared income form a joint account)
  updated_at: number; //timestamp
  created_at: number; //timestamp
}

export interface ISource {
  id: string;
  name: string;
  sort_order: number;
  is_active: boolean;
  updated_at: number;
  created_at: number;
}

export interface ITagSuggestion {
  tag: string;
}

export interface ITagMetadata {
  tag: string;
  count: number;
  lastUsed: string; // ISO String
}

export interface IInvestment {
  id: string;
  invested_amount: number; // in cents to avoid floating point issues
  current_amount: number; // in cents, value at last statement
  matured_amount: number; // in cents to avoid floating point issues
  invested_date: string; // ISO date string (e.g., "2024-01-01")
  maturity_date: string; // ISO date string (e.g., "2024-01-01")
  rate_of_return: number; // percentage (e.g., 5.5 for 5.5%)
  type: string; // e.g., "stocks", "bonds", "real estate", "GICs", "mutual funds", "ETFs", "cryptocurrency"
  institution: string; // e.g., "TD Bank", "RBC", "Vanguard", "Coinbase"
  comment: string;
  taxible: boolean; // whether the investment is taxable or not
  tags: string[]; // who's investment this is
  updated_at: number; //timestamp
  created_at: number; //timestamp
}

// For investments I really only want to know how much I made each year
export interface IInvestmentIncome {
  id: string;
  amount: number; // in cents
  date: string; // YYYY-12-31 ISO date string end of year received
  comment: string; //RBC-TFSA-GIC-last 4 digits
  taxible: boolean;
  tags: string[]; // use this instead of owner field
}

// Form Types

export interface IExpenseFormData {
  amount: number; // in cents to avoid floating point issues
  date: string; // ISO date string (e.g., "2024-01-01")
  category_id: string; //nanoid
  comment: string;
  tags: string[];
  //attachment?: string; // base64 encoded image
}

export interface ICategoryFormData {
  name: string;
  parent_id: string | null; // For hierarchical categories (optional) null for parent categories
  color: string;
  sort_order: number;
  is_active: boolean;
}

export interface IIncomeFormData {
  amount: number; // in cents to avoid floating point issues
  date: string; // ISO date string (e.g., "2024-01-01")
  source_id: string;
  comment: string;
  tags: string[]; // could be from multiple people (e.g., shared income form a joint account)
}

export interface ISourceFormData {
  name: string;
  sort_order: number;
  is_active: boolean;
}

export type BackupSchedule = {
  frequency: "hourly" | "daily" | "weekly" | "monthly"; //hourly for easier testing
  lastBackupDate: string; // ISO date string (e.g., "2024-01-01")
  nextBackupDate: string; // ISO date string (e.g., "2024-01-01")
  lastBackupVersion: string; // version of the database at the time of the last backup
  reminderWasShown: string; // ISO date string, 
  // set to next day after shown so nag will happen again if backup not done
};
