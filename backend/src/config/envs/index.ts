import dotenv from "dotenv-flow";

process.env.NODE_ENV = process.env.NODE_ENV || "development";
process.env.AUTH_USER = process.env.AUTH_USER || "litdemo";
process.env.AUTH_PASS = process.env.AUTH_PASS || "litdemoinstructor";
process.env.JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

process.env.POSTGRES_HOST = process.env.POSTGRES_HOST || "localhost";
process.env.POSTGRES_PORT = process.env.POSTGRES_PORT || "5432";
process.env.POSTGRES_USER = process.env.POSTGRES_USER || "litdemodbuser";
process.env.POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD || "litdemodbpass";
process.env.POSTGRES_DB = process.env.POSTGRES_DB || "litdemo";
process.env.POSTGRES_SSL = process.env.POSTGRES_SSL || "false";

export const config = dotenv.config();
export const isProduction = process.env.NODE_ENV === "production";
export const envs = process.env;
