import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/db.js";
import apiRoutes from "./routes/index.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(
  cors({
    origin: env.corsOrigin.split(",").map((origin) => origin.trim()),
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

app.use("/api", apiRoutes);
app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDatabase();
  app.listen(env.port, () => {
    console.log(`Sweet Fusion API running on http://localhost:${env.port}`);
  });
};

startServer();
