import express from "express";
import { initDependencies } from "./di/container"; // Import từ file container

const app = express();
const PORT = 3000;

// --- GIAI ĐOẠN LẤY HÀNG (Resolve Dependencies) ---
// Gọi hàm init để lấy các controller đã được đấu dây sẵn
const { pingController } = initDependencies(); 

// --- CẤU HÌNH ROUTE ---
app.get("/ping", pingController.getPing.bind(pingController));
app.post("/ping", pingController.sendPing.bind(pingController));

// --- KHỞI ĐỘNG SERVER ---
app.listen(PORT, () => {
  console.log(`Hexagonal Ping is running at http://localhost:${PORT}`);
});