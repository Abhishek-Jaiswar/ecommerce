import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  mrp: string;
  discount: string;
  tax: string;
  description: string;
  category: mongoose.Types.ObjectId;
  subCategory: mongoose.Types.ObjectId;
  image: {
    url: string;
    public_id: string;
  };
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
    },

    mrp: {
      type: String,
      required: true,
    },

    discount: {
      type: String,
      default: "0",
    },

    tax: {
      type: String,
      default: "0",
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    subCategory: {
      type: Schema.Types.ObjectId,
      ref: "SubCategory",
      required: true,
    },
    image: {
      url: {
        type: String,
        required: true,
      },
      public_id: {
        type: String,
        required: true,
      },
    },
  },
  { timestamps: true },
);

export const Product = mongoose.model<IProduct>("Product", productSchema);
