import express from "express";

import { uploadProfilePicture } from "../controllers/uploadController.js";
import protect from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const router = express.Router();



/**
 * @swagger
 * /upload/profile-picture:
 *   post:
 *     summary: Upload user profile picture
 *     description: Upload a profile picture to Cloudinary and update the user's profile.
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Image file (maximum 5MB)
 *     responses:
 *       200:
 *         description: Profile picture uploaded successfully
 *       400:
 *         description: No image file provided or invalid file
 *       401:
 *         description: Unauthorized
 */

router.post(
  "/profile-picture",
  protect,
  upload.single("image"),
  uploadProfilePicture
);

export default router;