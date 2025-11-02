import mongoose, { Document, Schema } from "mongoose";

export interface IProvenanceEntry {
  owner: mongoose.Types.ObjectId;
  ownerName: string;
  acquiredDate: Date;
  soldDate?: Date;
  price?: number;
  notes?: string;
}

export interface IProvenance extends Document {
  _id: string;
  product: mongoose.Types.ObjectId;
  history: IProvenanceEntry[];
  createdAt: Date;
  updatedAt: Date;
}

const ProvenanceEntrySchema = new Schema<IProvenanceEntry>(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    ownerName: {
      type: String,
      required: true,
    },
    acquiredDate: {
      type: Date,
      required: true,
    },
    soldDate: {
      type: Date,
    },
    price: {
      type: Number,
      min: 0,
    },
    notes: {
      type: String,
    },
  },
  { _id: false }
);

const ProvenanceSchema: Schema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      unique: true,
    },
    history: {
      type: [ProvenanceEntrySchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Index for quick lookups
ProvenanceSchema.index({ product: 1 });

export const Provenance = mongoose.model<IProvenance>(
  "Provenance",
  ProvenanceSchema
);
