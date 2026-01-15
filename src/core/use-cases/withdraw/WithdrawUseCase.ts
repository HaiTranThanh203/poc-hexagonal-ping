import { Transaction, TransactionType } from "../../domain/Transaction";
import { Wallet } from "../../domain/Wallet";
import { ITransactionRepository } from "../../ports/driven/ITransactionRepository";
import { IWalletRepository } from "../../ports/driven/IWalletRepository";
import { WithdrawCommand } from "./WithdrawCommand";
import { WithdrawResults } from "./WithdrawResult";
import { v4 as uuidv4 } from "uuid";
export class WithdrawUseCase {
  constructor(
    private readonly walletRepository: IWalletRepository,
    private readonly transactionRepository: ITransactionRepository
  ) {}
  async execute(command: WithdrawCommand): Promise<WithdrawResults> {
    // Implementation for withdraw use case
    const { userId, amount } = command;
    const wallet = await this.walletRepository.findByUserId(userId);
    if (!wallet) {
      throw new Error("Wallet not found");
    }
    const currentBalance = wallet.balance;
    if (currentBalance < amount) {
      throw new Error("Insufficient funds");
    }
    const newBalance = currentBalance - amount;
    await this.walletRepository.updateBalance(userId, newBalance);
    try {
      const transaction = new Transaction(
        uuidv4(),
        userId,
        amount,
        TransactionType.WITHDRAWAL,
        new Date()
      );
      await this.transactionRepository.save(transaction);
      return new WithdrawResults(
        userId,
        newBalance,
        currentBalance,
        amount,
        (wallet as Wallet).fullName,
        transaction.createdAt,
        transaction.id
      );
    } catch (error: any) {
      // Rollback the balance update in case of transaction save failure
      await this.walletRepository.updateBalance(userId, currentBalance);

      throw new Error(`Giao dịch không thành công do lỗi hệ thống`);
    }
  }
}
