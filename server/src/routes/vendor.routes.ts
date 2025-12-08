import { Router } from "express";
import { addVendor } from "../controllers/addVendor.contoller";
import { getVendors } from "../controllers/getVendors.contoller";
import { deleteVendor } from "../controllers/deleteVendors.contoller";

const router = Router();

router.post("/add", addVendor);
router.get("/all", getVendors);
router.delete("/delete/:id", deleteVendor);

export default router;
