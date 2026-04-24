import { Router } from "express";
import { handleBfhl } from "../controllers/bfhl.controller.js";

const router = Router();

router.post("/bfhl", handleBfhl);

export default router;
