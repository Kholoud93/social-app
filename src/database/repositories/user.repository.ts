import type { IUser } from "../models/user.model.js"
import { UserModel } from "../models/user.model.js"

export const userRepository = {
  findByEmail(email: string) {
    return UserModel.findOne({ email }).lean()
  },
  create(data: IUser) {
    return UserModel.create(data)
  },
}
