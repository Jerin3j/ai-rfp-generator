import { Router } from "express";
import { generateRFPController } from "../controllers/rfp.controller";

const router = Router();

router.post("/generate", generateRFPController);

export default router;
