import mongoose, { Document, Schema } from "mongoose";
import { AuthenticityStatus } from "../types/enums";

export interface IAuthenticity extends Document {
  _id: string;
  product: mongoose.Types.ObjectId;
  status: AuthenticityStatus;
  certificateUrl?: string;
  certificateNumber?: string;
  verifiedBy?: string;
  verificationDate?: Date;
  notes?: string;
  documents: string[]; // URLs to supporting documents
  createdAt: Date;
  updatedAt: Date;
}

const AuthenticitySchema: Schema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: Object.values(AuthenticityStatus),
      required: true,
      default: AuthenticityStatus.UNVERIFIED,
    },
    certificateUrl: {
      type: String,
    },
    certificateNumber: {
      type: String,
    },
    verifiedBy: {
      type: String,
    },
    verificationDate: {
      type: Date,
    },
    notes: {
      type: String,
    },
    documents: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Index for quick lookups
AuthenticitySchema.index({ product: 1 });
AuthenticitySchema.index({ status: 1 });

export const Authenticity = mongoose.model<IAuthenticity>(
  "Authenticity",
  AuthenticitySchema
);
