// backend/src/routes/restaurantRoutes.js
import express from "express";
import {
  listRestaurants,
  getRestaurantById,
  getMenu,
} from "../controllers/restaurantController.js";

const router = express.Router();

router.get("/", listRestaurants);
router.get("/:id", getRestaurantById);
router.get("/:id/menu", getMenu);

export default router;
