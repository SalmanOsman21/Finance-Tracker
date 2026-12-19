import express from "express";

import { getAdminOverview } from "../controllers/adminController.js";
import protect from "../middlewares/authMiddleware.js";
import adminOnly from "../middlewares/adminMiddleware.js";

const router = express.Router();



/**
 * @swagger
 * /admin/dashboard:
 *   get:
 *     summary: Get admin dashboard overview
 *     description: Retrieve overall users, transactions, income, expenses, balance and top spending categories.
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin overview retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Admin overview retrieved successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalUsers:
 *                       type: number
 *                       example: 2
 *                     totalTransactions:
 *                       type: number
 *                       example: 10
 *                     totalIncome:
 *                       type: number
 *                       example: 2500
 *                     totalExpenses:
 *                       type: number
 *                       example: 750
 *                     overallBalance:
 *                       type: number
 *                       example: 1750
 *                     topSpendingCategories:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: Food
 *                           total:
 *                             type: number
 *                             example: 300
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */

router.get("/dashboard", protect, adminOnly, getAdminOverview);

export default router;