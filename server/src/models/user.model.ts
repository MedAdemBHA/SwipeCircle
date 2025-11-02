import mongoose, { Document, Schema } from "mongoose";
import { UserRole } from "../types/enums";

export interface IUser extends Document {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  books: mongoose.Types.ObjectId[]; // Legacy field for backward compatibility
  products: mongoose.Types.ObjectId[]; // New field for all products
  wishlist: mongoose.Types.ObjectId[];
  avatar?: string;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.USER,
    },
    books: [{ type: mongoose.Types.ObjectId, ref: "Book" }], // Legacy
    products: [{ type: mongoose.Types.ObjectId, ref: "Product" }],
    wishlist: [{ type: mongoose.Types.ObjectId, ref: "Product" }],
    avatar: { type: String },
    bio: { type: String },
  },
  {
    timestamps: true,
  }
);

// Indexes
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1 });

export const User = mongoose.model<IUser>("User", UserSchema);