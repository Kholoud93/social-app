import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { config } from "../../config/index.js"
import { userRepository } from "../../database/repositories/user.repository.js"
import { AppError } from "../../utils/AppError.js"
import type { LoginDTO, RegisterDTO } from "./auth.dto.js"

export const authService = {
  async register(data: RegisterDTO) {
    const existingUser = await userRepository.findByEmail(data.email)

    if (existingUser) {
      throw new AppError("Email already exists", 409)
    }

    const hashedPassword = await bcrypt.hash(data.password, 10)
    const user = await userRepository.create({
      username: data.username,
      email: data.email,
      password: hashedPassword,
      image: data.image ?? "",
      gender: data.gender,
      isVerified: false,
    })

    const plainUser = user.toObject()
    const { password: _password, ...safeUser } = plainUser

    return safeUser
  },

  async login(data: LoginDTO) {
    const user = await userRepository.findByEmail(data.email)

    if (!user) {
      throw new AppError("User not found", 404)
    }

    const isMatch = await bcrypt.compare(data.password, user.password)

    if (!isMatch) {
      throw new AppError("Invalid login data", 401)
    }

    const token = jwt.sign({ id: String(user._id) }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    })

    const { password: _password, ...safeUser } = user

    return {
      token,
      user: safeUser,
    }
  },
}
