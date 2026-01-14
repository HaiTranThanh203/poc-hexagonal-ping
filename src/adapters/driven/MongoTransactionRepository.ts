import { Transaction, TransactionType } from "../../core/domain/Transaction";
import { ITransactionRepository } from "../../core/ports/driven/ITransactionRepository";
import { TransactionModel } from "./database/schemas/TransactionModel";


export class MongoTransactionRepository implements ITransactionRepository {
  
  async save(transaction: Transaction): Promise<void> {
    // Map Domain Entity -> Mongo Model
    await TransactionModel.create({
      _id: transaction.id,
      userId: transaction.userId,
      amount: transaction.amount,
      type: transaction.type,
      createdAt: transaction.createdAt
    });
  }

  async findHistoryByUserId(userId: string): Promise<Transaction[]> {
    const docs = await TransactionModel.find({ userId }).sort({ createdAt: -1 });
    
    // Map Mongo Documents -> Domain Entities
    return docs.map(doc => new Transaction(
      doc._id,
      doc.userId,
      doc.amount,
      doc.type as TransactionType, // Cast về Enum của Domain
      doc.createdAt
    ));
  }
}