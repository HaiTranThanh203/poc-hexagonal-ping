// Import Model vừa tạo

import { Wallet } from "../../core/domain/Wallet";
import { IWalletRepository } from "../../core/ports/driven/IWalletRepository";
import { WalletModel } from "./database/schemas/WalletModel";

export class MongoWalletRepository implements IWalletRepository {
  
  async findByUserId(userId: string): Promise<Wallet | null> {
    const doc = await WalletModel.findOne({ userId });
    if (!doc) return null;
    // Map từ Mongo Document -> Domain Entity
    return new Wallet(doc.userId, doc.balance);
  }

  async updateBalance(userId: string, newBalance: number): Promise<Wallet> {
    // Upsert: Tìm thấy thì update, chưa thấy thì tạo mới
    const doc = await WalletModel.findOneAndUpdate(
      { userId },
      { balance: newBalance },
      { upsert: true, new: true }
    );
    return new Wallet(doc.userId, doc.balance);
  }

  async findAll(): Promise<Wallet[]> {
    const docs = await WalletModel.find();
    return docs.map(doc => new Wallet(doc.userId, doc.balance));
  }
    async save(wallet: Wallet): Promise<void> { 
    const newWallet = new WalletModel({
        userId: wallet.userId,
        balance: wallet.balance 
    });
    await newWallet.save();
  } 
  
}