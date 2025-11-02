import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import userRoutes from "./routes/user.route";
// import bookRoutes from "./routes/book.route"; // Legacy
// import exchangeRoutes from "./routes/exchange.route"; // Legacy - OLD MODEL, DO NOT USE
import productRoutes from "./routes/product.route";
import adminRoutes from "./routes/admin.route";
import authenticityRoutes from "./routes/authenticity.route";
import provenanceRoutes from "./routes/provenance.route";
import contentTypeRoutes from "./routes/contentType.route";
import exchangeRequestRoutes from "./routes/exchangeRequest.route";

dotenv.config();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI || '')
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
      console.log(`📚 API Documentation available at http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// Swagger Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: "SwipeCircle API Documentation",
}));

// Swagger JSON endpoint
app.get("/api-docs.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

// Routes
app.use("/api/auth", userRoutes);
app.use("/api/users", userRoutes); // User-related endpoints
// app.use("/api/book", bookRoutes); // Legacy - Removed, use products instead
// app.use("/api/exchange-request", exchangeRoutes); // Legacy - Now uses products
app.use("/api/products", productRoutes);
app.use("/api/exchange-requests", exchangeRequestRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/authenticity", authenticityRoutes);
app.use("/api/provenance", provenanceRoutes);
app.use("/api/content-types", contentTypeRoutes);

// Error handling middleware (must be after routes)
app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    res.status(err.status || 500).json({
      message: err.message || "Internal Server Error",
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
  }
);