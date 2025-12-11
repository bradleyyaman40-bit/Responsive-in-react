import express from "express";
import { getAllCards, getCardById } from "../controllers/cardController.js";
import validateId from "../middleware/validateId.js";

const router = express.Router();

router.get("/", getAllCards);
router.get("/:id", validateId, getCardById);

export default router;