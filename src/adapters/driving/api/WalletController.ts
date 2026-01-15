import { DepositUseCase } from "./../../../core/use-cases/deposit/DepositUseCase";
import { Request, Response } from "express";
import { IWalletUseCase } from "../../../core/ports/driving/IWalletUseCase";
import { WithdrawUseCase } from "../../../core/use-cases/withdraw/WithdrawUseCase";
import { GetBalanceUseCase } from "../../../core/use-cases/get-balance/GetBalanceUseCase";
import { GetHistoryUseCase } from "../../../core/use-cases/get-history/GetHistoryUseCase";
import { GetHistoryQuery } from "../../../core/use-cases/get-history/GetHistoryQuery";
import { GetBalanceQuery } from "../../../core/use-cases/get-balance/GetBalanceQuery";
import { WithdrawCommand } from "../../../core/use-cases/withdraw/WithdrawCommand";
import { DepositCommand } from "../../../core/use-cases/deposit/DepositCommand";

export class WalletController {
  constructor(
    private depositUseCase: DepositUseCase,
    private withdrawUseCase: WithdrawUseCase,
    private getBalanceUseCase: GetBalanceUseCase,
    private getHistoryUseCase: GetHistoryUseCase
  ) {}

  // 1. API Nạp tiền (POST /deposit)
  async deposit(req: Request, res: Response) {
    try {
      const { userId, amount } = req.body;
      const command = new DepositCommand(userId, amount);

      const result = await this.depositUseCase.execute(command);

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
      const command = new WithdrawCommand(userId, amount);
      const result = await this.withdrawUseCase.execute(command);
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
      const { userId } = req.params;
      const query = new GetBalanceQuery(userId);
      // Lấy userId trên URL
      const result = await this.getBalanceUseCase.execute(query);
      res.status(200).json(result);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  // 4. API Xem lịch sử (GET /history/:userId)
  async getHistory(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const query = new GetHistoryQuery(userId);
      const result = await this.getHistoryUseCase.execute(query);
      res.status(200).json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
