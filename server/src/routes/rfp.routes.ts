import { Router } from "express";
import { generateRFPController } from "../controllers/rfp.controller";
import { saveRfpController } from "../controllers/saveRfp.controller";
import { getRfps } from "../controllers/getRfps.controller";
import { sendRfpController } from "../controllers/sendRfp.controller";

const router = Router();

router.post("/generate", generateRFPController);
router.post("/save-rfp", saveRfpController);
router.get("/all", getRfps);
router.post("/send", sendRfpController);


export default router;
