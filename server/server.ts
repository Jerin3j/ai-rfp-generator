import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

require('../server/src/utils/db');

import rfpRoutes from "./src/routes/rfp.routes";
import vendorRoutes from "./src/routes/vendor.routes";
import gmailRoutes from "./src/routes/gmail.routes";


const app = express();
app.use(cors());
app.use(express.json());


app.get("/health", (req, res) => res.send("OK"))

app.use("/api/rfp", rfpRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/gmail", gmailRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));
