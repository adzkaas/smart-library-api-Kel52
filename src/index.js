import dotenv from "dotenv";
import express from "express";
import authorRoutes from "./routes/authorRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import loanRoutes from "./routes/loanRoutes.js";
import memberRoutes from "./routes/memberRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

// Grouping Routes
app.use("/api/books", bookRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/authors", authorRoutes);
app.use("/api/categories", categoryRoutes);

app.get("/", (req, res) => res.send("Smart Library API is Running..."));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

setInterval(() => {}, 1000);