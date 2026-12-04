import mongoose, { Schema, type HydratedDocument } from "mongoose";

import {
  AccountStatusEnum,
  AvailableAccountStatus,
  AvailableUserRoles,
  UserRolesEnum,
} from "../utils/constants.js";

export interface IUser {
  fullName: string;
  email: string;
  passwordHash: string;
  mobileNumber: string;

  isVerified: boolean;
  verificationToken?: string;
  verificationTokenExpireAt?: Date;

  resetPasswordToken?: string;
  resetPasswordTokenExpireAt?: Date;

  role: (typeof AvailableUserRoles)[number];
  accountStatus: (typeof AvailableAccountStatus)[number];

  lastLogin?: Date;
  tokenVersion: number;

  createdAt: Date;
  updatedAt: Date;
}

export type UserDocument = HydratedDocument<IUser>;

const userSchema = new Schema<IUser>(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: 2,
      maxlength: 60,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    passwordHash: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },

    mobileNumber: {
      type: String,
      required: [true, "Mobile number is required"],
      unique: true,
      trim: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    verificationToken: {
      type: String,
      select: false,
    },

    verificationTokenExpireAt: {
      type: Date,
      select: false,
    },

    resetPasswordToken: {
      type: String,
      select: false,
    },

    resetPasswordTokenExpireAt: {
      type: Date,
      select: false,
    },

    role: {
      type: String,
      enum: AvailableUserRoles,
      default: UserRolesEnum.BUYER,
    },

    accountStatus: {
      type: String,
      enum: AvailableAccountStatus,
      default: AccountStatusEnum.ACTIVE,
    },

    lastLogin: {
      type: Date,
    },

    tokenVersion: {
      type: Number,
      default: 0,
      select: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const userModel = mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default userModel;
