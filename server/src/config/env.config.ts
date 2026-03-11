import { z } from "zod";
import { configDotenv } from "dotenv";
configDotenv();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  PORT: z.string().transform(Number).pipe(z.number().min(1).max(65535)),

  DATABASE_URL: z.string().min(1),

  CORS_ORIGIN: z.string().min(1).default("http://localhost:5173"),

  JWT_SECRET: z.string().min(32, "JWT secret must be at least 32 characters"),
  JWT_EXPIRES_IN: z.string().default("15m"),
  
  CLOUDINARY_CLOUD_NAME: z.string().min(1),
  CLOUDINARY_API_KEY: z.string().min(1),
  CLOUDINARY_API_SECRET: z.string().min(1),
});

const parseEnv = () => {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof z.ZodError) {
      error.issues.forEach((err) => {
        console.log(err.message);
      });
      process.exit(1);
    }
    throw error;
  }
};

export const Env = parseEnv();

export const isProduction = Env.NODE_ENV === "production";
export const isDevelopment = Env.NODE_ENV === "development";
