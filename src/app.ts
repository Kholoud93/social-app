import express from "express"
import { errorHandler } from "./middleware/error.middleware.js"
import { authRouter } from "./modules/auth/auth.controller.js"

export const app = express()

app.use(express.json())
app.use("/auth", authRouter)
app.use(errorHandler)
