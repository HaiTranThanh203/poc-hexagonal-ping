import { Transaction } from "../../domain/Transaction";

export interface ITransactionRepository {
  save(transaction: Transaction): Promise<void>;
  findHistoryByUserId(userId: string): Promise<Transaction[]>;
}