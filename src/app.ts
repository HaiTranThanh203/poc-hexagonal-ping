import dotenv from 'dotenv';
import express from "express"
import { initDependencies } from "./di/container";
import { connectToDatabase } from "./adapters/driven/database/mongodb";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

// 3. Khởi tạo Dependencies
const { pingController, walletController } = initDependencies();

// 4. Cấu hình Route
// Health check: 
app.get("/health", (req, res) => res.status(200).send("App is alive!"));

app.get("/ping", pingController.getPing.bind(pingController));
app.post("/ping", pingController.sendPing.bind(pingController));
app.post("/deposit", walletController.deposit.bind(walletController));
app.post("/withdraw", walletController.withdraw.bind(walletController));
app.get("/wallet", walletController.getAllWallets.bind(walletController));
app.get("/wallet/:userId", walletController.getBalance.bind(walletController));
app.get("/history/:userId", walletController.getHistory.bind(walletController));


// 5. Khởi động Server & Database song song
app.listen(PORT, () => {
  console.log(`🚀 Hexagonal Ping is running at http://localhost:${PORT}`);
  // Gọi kết nối DB 
  connectToDatabase(); 
});