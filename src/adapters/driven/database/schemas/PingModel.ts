import mongoose, { Schema, Document } from 'mongoose';

// 1. Định nghĩa Interface cho Document 
export interface PingDocument extends Document {
  count: number;
}

const PingSchema: Schema = new Schema({
  // count bắt buộc, mặc định là 0
  count: { type: Number, required: true, default: 0 },
});
// 2. Tạo Model từ Schema và Interface
export const PingModel = mongoose.model<PingDocument>('Ping', PingSchema);