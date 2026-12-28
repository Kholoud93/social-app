import { Schema, model } from "mongoose"

export enum Gender {
  Male = 0,
  Female = 1,
}

export interface IUser {
  username: string
  email: string
  password: string
  image: string
  gender?: Gender
  isVerified: boolean
}

const userSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
    gender: {
      type: Number,
      enum: [Gender.Male, Gender.Female],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
)

export const UserModel = model<IUser>("User", userSchema)
