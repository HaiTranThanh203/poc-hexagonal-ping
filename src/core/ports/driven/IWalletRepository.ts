import { Wallet } from "../../domain/Wallet";

export interface IWalletRepository {
    findByUserId(userId: string): Promise<Wallet | null>;
    save (wallet:Wallet): Promise<void>;
    findAll(): Promise<Wallet[]>;
    updateBalance(userId: string, newBalance: number): Promise<Wallet>;
    
}