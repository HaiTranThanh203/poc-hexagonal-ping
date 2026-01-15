import { GetBalanceQuery } from './../get-balance/GetBalanceQuery';
import { ITransactionRepository } from "../../ports/driven/ITransactionRepository";
import { GetHistoryQuery } from "./GetHistoryQuery";
import { GetHistoryResult } from "./GetHistoryResult";

export class GetHistoryUseCase {
    constructor(
        private readonly transactionRepository : ITransactionRepository
    ) {}
    async execute(query : GetHistoryQuery): Promise<GetHistoryResult> {
        const { userId } = query;
        const transactions = await this.transactionRepository.findHistoryByUserId(userId);
        const transactionItems = transactions.map(tx => ({
            id: tx.id,
            amount: tx.amount,
            type: tx.type,
            date: tx.createdAt
        }));
        return new GetHistoryResult(
            userId,
            transactionItems
        );  
    }
}