import { Router } from "express";
import { postTranslate } from "../controllers/translate.controller.js";

const router = Router();
router.post("/translate", postTranslate);

export default router;
