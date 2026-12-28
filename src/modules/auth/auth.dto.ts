import type { Gender } from "../../database/models/user.model.js"

export interface RegisterDTO {
  username: string
  email: string
  password: string
  image?: string
  gender?: Gender
}

export interface LoginDTO {
  email: string
  password: string
}
