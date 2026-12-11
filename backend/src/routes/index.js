import { Router } from "express";
import categoryRoutes from "./categoryRoutes.js";
import productRoutes from "./productRoutes.js";
import orderRoutes from "./orderRoutes.js";
import contactRoutes from "./contactRoutes.js";
import newsletterRoutes from "./newsletterRoutes.js";
import { isDatabaseConnected } from "../config/db.js";

const router = Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    service: "sweet-fusion-api",
    database: isDatabaseConnected() ? "connected" : "fallback-memory",
    timestamp: new Date().toISOString(),
  });
});

router.use("/categories", categoryRoutes);
router.use("/products", productRoutes);
router.use("/orders", orderRoutes);
router.use("/contact", contactRoutes);
router.use("/newsletter", newsletterRoutes);

export default router;
