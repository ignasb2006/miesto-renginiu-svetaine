import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import seedAdmin from "./seedadmin.js";
import authRouter from "./routes/auth.js";
import eventsRouter from "./routes/events.js";
import likesRouter from "./routes/likes.js";
import path from "path";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/events", eventsRouter);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/likes", likesRouter)

seedAdmin();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
