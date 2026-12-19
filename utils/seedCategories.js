import Category from "../models/Category.js";

const defaultCategories = [
  { name: "Salary", type: "income" },
  { name: "Business", type: "income" },
  { name: "Investment", type: "income" },

  { name: "Food", type: "expense" },
  { name: "Transport", type: "expense" },
  { name: "Shopping", type: "expense" },
  { name: "Health", type: "expense" },
  { name: "Education", type: "expense" },
  { name: "Entertainment", type: "expense" },
  { name: "Bills", type: "expense" },
];

export const seedCategories = async () => {
  for (const category of defaultCategories) {
    await Category.updateOne(
      {
        name: category.name,
        type: category.type,
        user: null,
      },
      {
        $setOnInsert: category,
      },
      { upsert: true }
    );
  }

  console.log("Default categories seeded successfully");
};