import { Router } from "express";
import { generateRFPController } from "../controllers/rfp.controller";
import { saveRfpController } from "../controllers/saveRfp.controller";

const router = Router();

router.post("/generate", generateRFPController);
router.post("/save-rfp", saveRfpController);

export default router;
