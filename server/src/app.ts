import express, {
  type Application,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import productRoutes from "./modules/admin/products/product.routes";
import categoryRoutes from "./modules/admin/categories/category.route";
import userRoutes from "./modules/user/user.routes";
import subCategoryRoutes from "./modules/admin/sub-categories/subcategory.route";
import expressRateLimit from "express-rate-limit";
import helmet from "helmet";

export const createApp = (): Application => {
  const app = express();

  app.use(helmet());
  app.use(
    expressRateLimit({
      windowMs: 15 * 60 * 1000,
      max: 100,
      message: "Too many requests from this IP, please try again later.",
    }),
  );

  app.use((req: Request, _res: Response, next: NextFunction) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });

  app.use(cookieParser());

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN,
      credentials: true,
    }),
  );

  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));

  app.get("/", (_req: Request, res: Response) => {
    res.json({
      health: "Ok",
      status: "Up and running",
    });
  });

  app.use("/api/v1/auth", authRoutes);
  app.use('/api/v1/users', userRoutes)
  app.use("/api/v1/admin/products", productRoutes);
  app.use("/api/v1/admin/categories", categoryRoutes);
  app.use("/api/v1/admin/sub-categories", subCategoryRoutes);

  app.use((req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      message: `Route ${req.originalUrl} not found`,
    });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  });

  return app;
};
