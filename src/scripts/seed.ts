import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import "dotenv/config";
// --- 1. ĐỊNH NGHĨA MODEL TẠM (Để chạy độc lập) ---
// (Copy y hệt cấu trúc trong MongoRepositories.ts)

const WalletSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  balance: { type: Number, required: true, default: 0 },
});

const TransactionSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  userId: { type: String, required: true },
  amount: { type: Number, required: true },
  type: { type: String, required: true }, // DEPOSIT hoặc WITHDRAWAL
  createdAt: { type: Date, required: true },
});

const WalletModel = mongoose.model("Wallet", WalletSchema);
// Lưu ý: Nếu Model đã tồn tại thì dùng existing, nếu chưa thì tạo mới (tránh lỗi OverwriteModelError)
const TransactionModel = mongoose.models.Transaction || mongoose.model("Transaction", TransactionSchema);

const MONGO_URI = process.env.MONGO_URI || "mongodb://admin:password123@localhost:27017/ping_database?authSource=admin";
async function seedData() {
  try {
   
    await mongoose.connect(MONGO_URI);
    console.log("✅ Đã kết nối MongoDB");

    await WalletModel.deleteMany({});
    await TransactionModel.deleteMany({});
   

    // --- 3. TẠO DATA VÍ (WALLETS) ---
    const wallets = [
      { userId: "haitt", balance: 1000 },      
      { userId: "admin", balance: 50000 },     
      { userId: "user-moi", balance: 0 },      
    ];

    await WalletModel.insertMany(wallets);
    console.log("💰 Đã tạo xong Ví");

    // --- 4. TẠO DATA LỊCH SỬ (TRANSACTIONS) ---
    // Lưu ý: Logic phải khớp với số dư ở trên
    const transactions = [
      // Lịch sử của 'haitt' (Nạp 5k - Rút 4k = Còn 1k)
      {
        _id: uuidv4(),
        userId: "haitt",
        amount: 5000,
        type: "DEPOSIT",
        createdAt: new Date(Date.now() - 86400000), // Lùi lại 1 ngày (Hôm qua)
      },
      {
        _id: uuidv4(),
        userId: "haitt",
        amount: 4000,
        type: "WITHDRAWAL", // Nhớ check enum trong code chính của bạn là WITHDRAW hay WITHDRAWAL nhé
        createdAt: new Date(), // Hôm nay
      },

      // Lịch sử của 'admin' (Nạp 50k)
      {
        _id: uuidv4(),
        userId: "admin",
        amount: 50000,
        type: "DEPOSIT",
        createdAt: new Date(),
      },
    ];

    await TransactionModel.insertMany(transactions);
    console.log("📜 Đã tạo xong Lịch sử giao dịch");

  } catch (error) {
    console.error("❌ Lỗi Seeding:", error);
  } finally {
    await mongoose.disconnect();
   
  }
}

seedData();