import express from "express";

import {
  getCategories,
  createCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import protect from "../middlewares/authMiddleware.js";
import { categorySchema } from "../schemas/categorySchema.js";
import validate from "../middlewares/validateMiddleware.js";

const router = express.Router();


/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Get all available categories
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 *       401:
 *         description: Unauthorized
 */

router.get("/", protect, validate(categorySchema) ,getCategories);


/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Create a custom category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - type
 *             properties:
 *               name:
 *                 type: string
 *                 example: Gym
 *               type:
 *                 type: string
 *                 enum: [income, expense]
 *                 example: expense
 *     responses:
 *       201:
 *         description: Category created successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 */

router.post("/", protect, createCategory);


/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Delete a custom category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 6b012933763025ebe6defa1b
 *     responses:
 *       200:
 *         description: Category deleted successfully
 *       404:
 *         description: Category not found
 *       401:
 *         description: Unauthorized
 */

router.delete("/:id", protect, deleteCategory);

export default router;