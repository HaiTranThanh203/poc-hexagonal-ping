import { Wallet } from "./../domain/Wallet";
import { ITransactionRepository } from "../ports/driven/ITransactionRepository";
import { IWalletRepository } from "../ports/driven/IWalletRepository";
import { IWalletUseCase } from "../ports/driving/IWalletUseCase";
import { Transaction, TransactionType } from "../domain/Transaction";
import { v4 as uuidv4 } from "uuid";
export class WalletService implements IWalletUseCase {
  constructor(
    private walletRepository: IWalletRepository,
    private transactionRepository: ITransactionRepository
  ) {}

  async getWalletByUserId(userId: string): Promise<Wallet | null> {
     if (!userId || userId.trim() === "") {
      throw new Error("User not found");
    }
    const wallet = await this.walletRepository.findByUserId(userId);
    if (!wallet) {
      throw new Error("User not found");
    }
    return wallet;
  }
  async depositMoney(userId: string, amount: number): Promise<Wallet> {
    if (amount === 0) {
      throw new Error("Deposit amount must be positive not zero");
    }
    if (amount < 0) {
      throw new Error("Deposit amount must be positive not negative number");
    }

    const wallet = await this.walletRepository.findByUserId(userId);
    if (!wallet) {
      throw new Error("Wallet not found");
    }
    const currentBalance = wallet.balance;
    const newBalance = currentBalance + amount;
    await this.walletRepository.updateBalance(userId, newBalance);
    try {
      const transaction = new Transaction(
        uuidv4(),
        userId,
        amount,
        TransactionType.DEPOSIT,
        new Date()
      );
      await this.transactionRepository.save(transaction);
      return new Wallet(userId, newBalance);
    } catch (error: any) {
      // Rollback the balance update in case of transaction save failure
      await this.walletRepository.updateBalance(userId, currentBalance);

      throw new Error(`Giao dịch không thành công do lỗi hệ thống`);
    }
  }
  async withdrawMoney(userId: string, amount: number): Promise<Wallet> {
    if (amount === 0) {
      throw new Error("Withdrawal amount must be positive not zero");
    }
    if (amount < 0) {
      throw new Error("Withdrawal amount must be positive not negative number");
    }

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
      return new Wallet(userId, newBalance);
    } catch (error: any) {
      // Rollback the balance update in case of transaction save failure
      await this.walletRepository.updateBalance(userId, currentBalance);
      throw new Error(`Giao dịch không thành công do lỗi hệ thống`);
    }

  }
  async getAllWallets(): Promise<Wallet[]> {
    return this.walletRepository.findAll();
  }
  async getTransactionHistory(userId: string): Promise<Transaction[]> {
    if (!userId || userId.trim() === "") {
      throw new Error("Invalid userId");
    }
    const wallet = await this.walletRepository.findByUserId(userId);
    if (!wallet) {
      throw new Error("Wallet not found");
    }
    return this.transactionRepository.findHistoryByUserId(userId);
  }
}
