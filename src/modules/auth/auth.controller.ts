import { Router } from "express"
import type { NextFunction, Request, Response } from "express"
import type { LoginDTO, RegisterDTO } from "./auth.dto.js"
import { authService } from "./auth.service.js"

export const authRouter = Router()

authRouter.post("/register", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await authService.register(req.body as RegisterDTO)

    res.status(201).json({
      message: "User created",
      user,
    })
  } catch (error) {
    next(error)
  }
})

authRouter.post("/login", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.login(req.body as LoginDTO)

    res.status(200).json({
      message: "Login successful",
      token: result.token,
      user: result.user,
    })
  } catch (error) {
    next(error)
  }
})
