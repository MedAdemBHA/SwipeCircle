import mongoose, { Document, Schema } from "mongoose";

export enum ExchangeStatus {
  PENDING = "pending",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
}

export interface IExchangeRequest extends Document {
  requester: mongoose.Types.ObjectId;
  requestee: mongoose.Types.ObjectId;
  offeredProduct: mongoose.Types.ObjectId;
  requestedProduct: mongoose.Types.ObjectId;
  status: ExchangeStatus;
  message?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ExchangeRequestSchema = new Schema<IExchangeRequest>(
  {
    requester: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    requestee: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    offeredProduct: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    requestedProduct: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(ExchangeStatus),
      default: ExchangeStatus.PENDING,
    },
    message: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ExchangeRequestSchema.index({ requester: 1, status: 1 });
ExchangeRequestSchema.index({ requestee: 1, status: 1 });
ExchangeRequestSchema.index({ status: 1 });

export const ExchangeRequest = mongoose.models.ExchangeRequest || mongoose.model<IExchangeRequest>(
  "ExchangeRequest",
  ExchangeRequestSchema
);
