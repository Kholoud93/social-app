import mongoose from "mongoose"
import { config } from "../config/index.js"

export const connectDatabase = async () => {
  await mongoose.connect(config.mongoUri)
  console.log("Database connected")
}
