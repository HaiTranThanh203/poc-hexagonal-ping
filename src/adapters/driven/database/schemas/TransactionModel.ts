import mongoose, { Schema, Document } from "mongoose";

export interface ITransactionDoc extends Omit<Document, '_id'> {
  _id: string; // Override _id mặc định để dùng UUID
  userId: string;
  amount: number;
  type: string;
  createdAt: Date;
}

const TransactionSchema: Schema = new Schema(
  {
    _id: { 
      type: String, 
      required: true 
    }, 
    userId: { 
      type: String, 
      required: true,
      index: true // Index để sau này query lịch sử theo user cho nhanh
    },
    amount: { 
      type: Number, 
      required: true 
    },
    type: { 
      type: String, 
      required: true,
      enum: ['DEPOSIT', 'WITHDRAWAL'] 
    },
    createdAt: { 
      type: Date, 
      required: true,
      default: Date.now 
    },
  },
  {
    _id: false, //dung _id do minh dinh nghia
    versionKey: false
  }
);

export const TransactionModel = mongoose.model<ITransactionDoc>("Transaction", TransactionSchema);