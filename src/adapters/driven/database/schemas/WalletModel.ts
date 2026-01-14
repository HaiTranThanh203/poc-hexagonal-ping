import mongoose, { Schema, Document } from "mongoose";

// Định nghĩa Interface cho Document (để TypeScript hiểu)
export interface IWalletDoc extends Document {
  userId: string;
  balance: number;
}

const WalletSchema: Schema = new Schema(
  {
    userId: { 
      type: String, 
      required: true, 
      unique: true, 
      index: true   
    },
    balance: { 
      type: Number, 
      required: true, 
      default: 0 
    },
  },
  {
    timestamps: true, // Tự động thêm createdAt, updatedAt
    versionKey: false // Bỏ field __v
  }
);

export const WalletModel = mongoose.model<IWalletDoc>("Wallet", WalletSchema);