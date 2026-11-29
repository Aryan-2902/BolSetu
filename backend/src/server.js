import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import translateRoute from "./routes/translate.route.js";
import authRoute from "./routes/auth.route.js";

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/", translateRoute);
app.use("/", authRoute);
app.get("/health", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`BolSetu backend running on http://localhost:${PORT}`);
});
