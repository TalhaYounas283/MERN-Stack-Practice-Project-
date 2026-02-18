// routes/userRoutes.ts

import { Router } from "express";
import {
  getAllUsersController,
  createUserController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from "../controller/userController.js";
import { validateUser } from "../middleware/validationMiddleware.js";
import { loginController } from "../controller/loginController.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

// Public route
router.post("/login", loginController);

// Protected routes - Admin only
router.get("/", authMiddleware, getAllUsersController);
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("ADMIN"),
  validateUser,
  createUserController,
);
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getUserByIdController,
);
router.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  validateUser,
  updateUserController,
);
router.delete(
  "/delete/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteUserController,
);

export default router;
