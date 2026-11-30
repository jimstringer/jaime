import { db } from "./db";
import { nanoid } from "nanoid";

export async function initDatabase(): Promise<void> {
  const categoryCount = await db.categories.count();
  const sourceCount = await db.sources.count();

  if (categoryCount > 0 && sourceCount > 0) {
    console.log("Database already populated. Skipping.");
    return;
  }

  if (categoryCount === 0) {
    console.log("Populating database with initial categories");
    await db.categories.bulkAdd([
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
        is_active: false,  // only used in import from rxdb version of app
        updated_at: Date.now(),
        created_at: Date.now(),
        color: "",
      },
    ]);
  }

  if (sourceCount === 0) {
    await db.sources.bulkAdd([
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
  }
}