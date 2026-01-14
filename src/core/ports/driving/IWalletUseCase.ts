import { Transaction } from "../../domain/Transaction";
import { Wallet } from "../../domain/Wallet";

export interface IWalletUseCase {
    getWalletByUserId(userId: string): Promise<Wallet | null>;
    depositMoney(userId: string, amount: number): Promise<Wallet>;
    withdrawMoney(userId: string, amount: number): Promise<Wallet>;
    getAllWallets(): Promise<Wallet[]>;
    getTransactionHistory(userId: string): Promise<Transaction[]>;  
}