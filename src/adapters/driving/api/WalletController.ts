import { Request, Response } from "express";
import { IWalletUseCase } from "../../../core/ports/driving/IWalletUseCase";

export class WalletController {
  constructor(private walletService: IWalletUseCase) {}

  // 1. API Nạp tiền (POST /deposit)
  async deposit(req: Request, res: Response) {
    try {
      const { userId, amount } = req.body;

      const result = await this.walletService.depositMoney(userId, amount);

      res.status(200).json({
        message: "Nạp tiền thành công",
        data: result,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // 2. API Rút tiền (POST /withdraw)
  async withdraw(req: Request, res: Response) {
    try {
      const { userId, amount } = req.body;
      const result = await this.walletService.withdrawMoney(userId, amount);
      res.status(200).json({
        message: "Rút tiền thành công",
        data: result,
      });
    } catch (error: any) {
      // Nếu lỗi là "User not found" hoặc "Insufficient funds" -> 400
      res.status(400).json({ error: error.message });
    }
  }

  // 3. API Xem số dư (GET /wallet/:userId)
  async getBalance(req: Request, res: Response) {
    try {
      const { userId } = req.params; // Lấy userId trên URL
      const result = await this.walletService.getWalletByUserId(userId);
      res.status(200).json(result);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  // 4. API Xem lịch sử (GET /history/:userId)
  async getHistory(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const result = await this.walletService.getTransactionHistory(userId);
      res.status(200).json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
  async getAllWallets(req: Request, res: Response) {
    try {
      const result = await this.walletService.getAllWallets();
      res.status(200).json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
