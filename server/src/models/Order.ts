import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface IOrderItemOptionChoice {
  label: string;
  priceDelta: number;
}

export interface IOrderItemOption {
  name: string;
  choices: IOrderItemOptionChoice[];
}

export interface IOrderItem {
  menuItem: Types.ObjectId;
  name: string; // denormalized for convenience
  quantity: number;
  basePrice: number; // in cents
  options?: IOrderItemOption[];
  imageUrl?: string;
}

export interface IOrder extends Document {
  user: Types.ObjectId;
  restaurant: Types.ObjectId;
  items: IOrderItem[];
  subtotal: number; // cents
  discount: number; // cents
  deliveryFee: number; // cents
  tax: number; // cents
  total: number; // cents
  status: OrderStatus;
  addressSnapshot: any;
  paymentIntentId?: string;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    menuItem: { type: Schema.Types.ObjectId, ref: 'MenuItem', required: true },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    basePrice: { type: Number, required: true, min: 0 },
    options: [
      new Schema(
        {
          name: String,
          choices: [
            new Schema(
              {
                label: String,
                priceDelta: Number
              },
              { _id: false }
            )
          ]
        },
        { _id: false }
      )
    ],
    imageUrl: String
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    restaurant: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true, index: true },
    items: { type: [OrderItemSchema], required: true },
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'],
      default: 'pending',
      index: true
    },
    addressSnapshot: {},
    paymentIntentId: { type: String }
  },
  { timestamps: true }
);

export const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
