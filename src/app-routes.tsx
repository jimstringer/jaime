import { createBrowserRouter } from "react-router";
import { RootErrorBoundary } from "./components/root-error-boundary";
import { RootLayout } from "./layouts/root-layout";
import {
  loadCategories,
  loadCategoriesAndTags,
  loadCatsAndSources,
  loadexpenseDetail,
  loadIncomeDetail,
  loadInvestmentDetail,
  loadSources,
  loadSourcesAndTags,
  loadTags,
  rootLoader,
} from "./loaders_actions/loaders";
import HydrateSpinner from "./components/hydrate-spinner";
import { Expenses } from "./pages/expense/expenses";
import { AddExpense } from "./pages/expense/add-expense";
import { ExpensesPage } from "./pages/expense/expenses-page";
import { IncomesPage } from "./pages/incomes/incomes-page";
import { AddIncome } from "./pages/incomes/add-income";
import { Incomes } from "./pages/incomes/incomes";
import { EditExpense } from "./pages/expense/edit-expense";
import { EditIncome } from "./pages/incomes/edit-income";
import { ReportRoot } from "./pages/reports/report-root";
import { Reports } from "./pages/reports/reports";
import { Settings } from "./pages/settings/settings";
import { SettingsRoot } from "./pages/settings/settings-root";
import { Categories } from "./pages/settings/categories";
import { TagList } from "./pages/settings/tag-list";
import { Sources } from "./pages/settings/sources";
import { Import } from "./pages/settings/Import";
import { Export } from "./pages/settings/Export";
import { CategoryBreakdown } from "./pages/reports/category-breakdown";
import { SourceBreakdown } from "./pages/reports/source-breakdown";
import { About } from "./pages/about";
import { ExpenseTagReport } from "./pages/reports/expense-tag-report";
import { IncomeTagReport } from "./pages/reports/income-tag-report";
import { InvestmentsPage } from "./pages/investments/investments-page";
import { Investments } from "./pages/investments/investments";
import { AddInvestment } from "./pages/investments/add-investment";
import { EditInvestment } from "./pages/investments/edit-investments";
import { MonthlyReport } from "./pages/reports/monthly-report";
import { Install } from "./pages/install";
//import { recurringMiddleware } from "./loaders_actions/recurringmiddleware";
import { YearlyReport } from "./pages/reports/yearly-report";
import { Themes } from "./pages/settings/themes";
import type { MiddlewareFunction } from "react-router";

const timingMiddleware: MiddlewareFunction = async ({ },next) => {
  const start = performance.now();
  await next();
  const duration = performance.now() - start;
  console.log(`Navigation took ${duration}ms`);
}


const AppRoutes = createBrowserRouter(
  [
    {
      Component: RootLayout, // RootLayout wraps the entire app
      //middleware: [timingMiddleware, recurringMiddleware],
      middleware: [timingMiddleware],
      HydrateFallback: HydrateSpinner,
      loader: rootLoader,
      ErrorBoundary: RootErrorBoundary,
      path: "/",
      children: [
        {
          //index: true,
          //path: "expenses",
          loader: loadCategoriesAndTags,
          id: "expenses-root",
          HydrateFallback: HydrateSpinner,
          Component: ExpensesPage, // wraps the nested expenses routes
          children: [
            {
              index: true,
              //action: expenseDeleteAction,
              Component: Expenses,
            },
            {
              path: ":expenseId",
              loader: loadexpenseDetail,
              //action: expenseEditActions,
              Component: EditExpense,
            },
            {
              path: "add",
              //action: newExpenseAction,
              Component: AddExpense,
            },
          ],
        },
        {
          path: "incomes",
          loader: loadSourcesAndTags, // need to load sources for the income form
          id: "incomes-root",
          HydrateFallback: HydrateSpinner,
          Component: IncomesPage, // wraps the nested incomes routes
          children: [
            {
              index: true,
              //action: incomeDeleteAction,
              Component: Incomes,
            },
            {
              path: "add",
              //action: newIncomeAction,
              Component: AddIncome,
            },
            {
              path: ":incomeId",
              loader: loadIncomeDetail,
              //action: incomeEditActions,
              Component: EditIncome,
            },
          ],
        },
        {
          path: "investments",
          id: "investments-root",
          HydrateFallback: HydrateSpinner,
          Component: InvestmentsPage,
          children: [
            {
              index: true,
              Component: Investments,
            },
            {
              path: "add",
              Component: AddInvestment,
            },
            {
              path: ":investmentId",
              loader: loadInvestmentDetail,
              Component: EditInvestment,
            },
          ],
        },
        {
          path: "settings",
          id: "settings-root",
          HydrateFallback: HydrateSpinner,
          loader: loadCatsAndSources,
          Component: SettingsRoot, // wraps the nested reports routes
          children: [
            {
              index: true,
              Component: Settings,
            },
            {
              path: "categories",
              //loader: loadCategories,
              Component: Categories,
            },
            {
              path: "sources",
              loader: loadSources,
              Component: Sources,
            },
            {
              path: "tags",
              loader: loadTags,
              Component: TagList,
            },
            {
              path: "themes",
              Component: Themes,
            },
            {
              path: "import",
              Component: Import,
            },
            {
              path: "export",
              Component: Export,
            },
            {
              path: "install",
              Component: Install,
            },
            {
              path: "about",
              Component: About,
            },
          ],
        },
        {
          path: "reports",
          id: "reports-root",
          HydrateFallback: HydrateSpinner,
          //loader: loadCatsAndSources,
          Component: ReportRoot, // wraps the nested reports routes
          children: [
            {
              index: true,
              Component: Reports,
            },
            {
              path: "categorybreakdown",
              loader: loadCategories,
              Component: CategoryBreakdown,
            },
            {
              path: "sourcebreakdown",
              loader: loadSources,
              Component: SourceBreakdown,
            },
            {
              path: "expensetagreport",
              loader: loadCategoriesAndTags,
              Component: ExpenseTagReport,
            },
            {
              path: "incometagreport",
              loader: loadSourcesAndTags,
              Component: IncomeTagReport,
            },
            {
              path: "monthly",
              loader: loadCatsAndSources,
              Component: MonthlyReport,
            },
            {
              path: "yearly",
              loader: loadCatsAndSources,
              Component: YearlyReport, // Default route that shows current yearly and monthly summary
            },
          ],
        },
        {
          path: "about",
          Component: About,
        },
        {
          path: "*",
          element: <div>Not Found</div>,
        },
      ],
    },
  ],
  {
    basename: "/jaime/",
  },
);

export default AppRoutes;
