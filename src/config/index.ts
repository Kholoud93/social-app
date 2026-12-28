import "dotenv/config"
import type { SignOptions } from "jsonwebtoken"

const mongoUri = String(process.env.MONGO_URI)  
const jwtSecret = String(process.env.JWT_SECRET)
const jwtExpiresIn = String(process.env.JWT_EXPIRES_IN ?? "7d") as SignOptions["expiresIn"]
const port = String(process.env.PORT ?? 3000)

if (!mongoUri || !jwtSecret) {
  throw new Error("Missing required environment variables")
}

export const config = {
  port,
  mongoUri,
  jwtSecret,
  jwtExpiresIn,
}
