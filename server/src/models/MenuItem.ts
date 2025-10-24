import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IMenuItem extends Document {
  restaurant: Types.ObjectId;
  name: string;
  description?: string;
  price: number; // in cents
  imageUrl?: string;
  ingredients?: string[];
  options?: Array<{
    name: string;
    choices: Array<{ label: string; priceDelta: number }>;
    required?: boolean;
    maxChoices?: number;
  }>;
  rating: number;
}

const MenuItemSchema = new Schema<IMenuItem>(
  {
    restaurant: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true, index: true },
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true, min: 0 },
    imageUrl: String,
    ingredients: [String],
    options: [
      new Schema(
        {
          name: String,
          choices: [
            new Schema(
              {
                label: String,
                priceDelta: { type: Number, default: 0 }
              },
              { _id: false }
            )
          ],
          required: { type: Boolean, default: false },
          maxChoices: { type: Number, default: 1 }
        },
        { _id: false }
      )
    ],
    rating: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const MenuItem: Model<IMenuItem> =
  mongoose.models.MenuItem || mongoose.model<IMenuItem>('MenuItem', MenuItemSchema);
