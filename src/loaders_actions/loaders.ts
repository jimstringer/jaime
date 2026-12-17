import { redirect, type LoaderFunctionArgs } from "react-router";
import {
  getAllCategories,
  getAllExpenses,
  getAllSources,
  getAllTags,
  getExpense,
  getIncome,
  getInvestment,
  getTagSuggestions,
} from "../lib/dexie/db";

export const rootLoader = async () => {
  
  //console.log("In root loader"); // loader runs only on first load or reload
  // on first run show install help
  const hasSeenInstallHelp = localStorage.getItem("installHelpShown") === "true";

  if (!hasSeenInstallHelp) {
    //store here to prevent infinite loop
    localStorage.setItem("installHelpShown", "true");
    throw redirect("/settings/install");
  }
}

export const loadExpenses = async ({ params }: LoaderFunctionArgs) => {
  let year: number = Number(params.year);
  let month: number = Number(params.month);

  if (!year || !month) {
    const now = new Date();
    year = now.getFullYear();
    month = now.getMonth() + 1;
  }
  // Define date range for the current month
  const startDate = new Date(year, month - 1, 1).toISOString().split("T")[0]; // First day of month
  const endDate = new Date(year, month, 0).toISOString().split("T")[0]; // Last day of month

  console.log("Fetching expenses from", startDate, "to", endDate);

  const expenses = await getAllExpenses(startDate, endDate);
  const categories = await getAllCategories();
  return { expenses, categories };
};

export const loadexpenseDetail = async ({ params }: LoaderFunctionArgs) => {
  const expenseId = params.expenseId;
  if (!expenseId) {
    throw new Error("expense ID is required");
  }
  const expense = await getExpense(expenseId);
  return { expense };
};

export const loadIncomeDetail = async ({ params }: LoaderFunctionArgs) => {
  const incomeId = params.incomeId;
  if (!incomeId) {
    throw new Error("Income ID is required");
  }
  const income = await getIncome(incomeId);
  return { income };
};

export const loadInvestmentDetail = async ({ params }: LoaderFunctionArgs) => {
  const investmentId = params.investmentId;
  if (!investmentId) {
    throw new Error("Investment ID required");
  }
  const investment = await getInvestment(investmentId);
  return { investment };
};

export const loadCategories = async () => {
  const categories = await getAllCategories();
  return { categories };
};

export const loadSources = async () => {
  const sources = await getAllSources(); // sources is an array
  return { sources };
};

export const loadTags = async () => {
  const tags = await getAllTags();
  return { tags };
};

export const loadCatsAndSources = async () => {
  const [categories, sources, today] = await Promise.all([
    getAllCategories(),
    getAllSources(),
    new Date(),
  ]);
  return { categories, sources, today };
};

export const loadSourcesAndTags = async () => {
  const [sources, tagsuggestions] = await Promise.all([
    getAllSources(),
    getTagSuggestions(),
  ]);
  return { sources, tagsuggestions };
};

// This loader is used for the expenses root route, which needs both categories and tags and today's date
export const loadCategoriesAndTags = async () => {
  const [categories, tagsuggestions, today] = await Promise.all([
    getAllCategories(),
    getTagSuggestions(),
    new Date(),
  ]);
  return { categories, tagsuggestions, today };
};
