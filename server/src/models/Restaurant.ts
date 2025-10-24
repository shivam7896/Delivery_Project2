import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IRestaurant extends Document {
  name: string;
  description?: string;
  cuisine: string[];
  rating: number;
  imageUrl?: string;
  isOpen: boolean;
  etaMinutes: number;
}

const RestaurantSchema = new Schema<IRestaurant>(
  {
    name: { type: String, required: true },
    description: String,
    cuisine: { type: [String], index: true },
    rating: { type: Number, default: 0 },
    imageUrl: String,
    isOpen: { type: Boolean, default: true },
    etaMinutes: { type: Number, default: 30 }
  },
  { timestamps: true }
);

export const Restaurant: Model<IRestaurant> =
  mongoose.models.Restaurant || mongoose.model<IRestaurant>('Restaurant', RestaurantSchema);
