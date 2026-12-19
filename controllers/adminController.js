
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

export const getAdminOverview = async (req, res, next) => {
  try {
    // Get total users
    const totalUsers = await User.countDocuments();

    // Get total transactions
    const totalTransactions = await Transaction.countDocuments();

    // Calculate income and expenses
    const summary = await Transaction.aggregate([
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" },
        },
      },
    ]);

    const totalIncome =
      summary.find((item) => item._id === "income")?.total || 0;

    const totalExpenses =
      summary.find((item) => item._id === "expense")?.total || 0;

    // Get top 5 spending categories
    const topSpendingCategories = await Transaction.aggregate([
      {
        $match: {
          type: "expense",
        },
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
      {
        $sort: {
          total: -1,
        },
      },
      {
        $limit: 5,
      },
    ]);

    res.status(200).json({
      success: true,
      message: "Admin overview retrieved successfully",
      data: {
        totalUsers,
        totalTransactions,
        totalIncome,
        totalExpenses,
        overallBalance: totalIncome - totalExpenses,
        topSpendingCategories,
      },
    });
  } catch (error) {
    next(error);
  }
};
