import { Router } from "express";
import { fetchVendorReplies } from "../controllers/gmail.controller";

const router = Router();

router.get("/vendor-replies", fetchVendorReplies);

export default router;
