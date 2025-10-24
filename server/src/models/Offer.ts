import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IOffer extends Document {
  restaurant?: Types.ObjectId;
  code: string;
  description?: string;
  discountType: 'percent' | 'fixed';
  discountValue: number; // percent or cents
  minSubtotal?: number; // cents
  active: boolean;
  startsAt?: Date;
  endsAt?: Date;
}

const OfferSchema = new Schema<IOffer>(
  {
    restaurant: { type: Schema.Types.ObjectId, ref: 'Restaurant' },
    code: { type: String, required: true, unique: true, index: true },
    description: String,
    discountType: { type: String, enum: ['percent', 'fixed'], required: true },
    discountValue: { type: Number, required: true },
    minSubtotal: Number,
    active: { type: Boolean, default: true },
    startsAt: Date,
    endsAt: Date
  },
  { timestamps: true }
);

export const Offer: Model<IOffer> = mongoose.models.Offer || mongoose.model<IOffer>('Offer', OfferSchema);
