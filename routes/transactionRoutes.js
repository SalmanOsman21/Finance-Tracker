
import express from "express";
import { createTransaction, deleteTransaction, getMonthlySummary, getTransactions, updateTransaction } from "../controllers/transactionController.js";
import protect from "../middlewares/authMiddleware.js";
import { transactionSchema } from "../schemas/transactionSchema.js";
import validate from "../middlewares/validateMiddleware.js";


const router = express.Router();


/**
 * @swagger
 * /transactions:
 *   post:
 *     summary: Create a new transaction
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - amount
 *               - type
 *               - category
 *             properties:
 *               title:
 *                 type: string
 *                 example: Monthly Salary
 *               amount:
 *                 type: number
 *                 example: 1500
 *               type:
 *                 type: string
 *                 enum: [income, expense]
 *                 example: income
 *               category:
 *                 type: string
 *                 example: Salary
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2026-11-21"
 *     responses:
 *       201:
 *         description: Transaction created successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 */

router.post("/", protect, validate(transactionSchema),createTransaction);


/**
 * @swagger
 * /transactions:
 *   get:
 *     summary: Get all transactions for logged-in user
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Transactions retrieved successfully
 *       401:
 *         description: Unauthorized
 */

router.get("/", protect, getTransactions);


/**
 * @swagger
 * /transactions/{id}:
 *   put:
 *     summary: Update an existing transaction
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 6b008a863218446102215e4e
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated Salary
 *               amount:
 *                 type: number
 *                 example: 2000
 *               type:
 *                 type: string
 *                 enum: [income, expense]
 *                 example: income
 *               category:
 *                 type: string
 *                 example: Salary
 *     responses:
 *       200:
 *         description: Transaction updated successfully
 *       404:
 *         description: Transaction not found
 *       401:
 *         description: Unauthorized
 */

router.put("/:id", protect, updateTransaction);


/**
 * @swagger
 * /transactions/{id}:
 *   delete:
 *     summary: Delete a transaction
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 6b008a863218446102215e4e
 *     responses:
 *       200:
 *         description: Transaction deleted successfully
 *       404:
 *         description: Transaction not found
 *       401:
 *         description: Unauthorized
 */

router.delete("/:id", protect, deleteTransaction );


/**
 * @swagger
 * /transactions/monthly-summary:
 *   get:
 *     summary: Get monthly income and expense summary
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *           example: 11
 *         description: Month number (1-12)
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *           example: 2026
 *         description: Year
 *     responses:
 *       200:
 *         description: Monthly summary retrieved successfully
 *       401:
 *         description: Unauthorized
 */

router.get("/monthly-summary", protect , getMonthlySummary)


export default router;
