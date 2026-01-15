import { IWalletRepository } from './../../ports/driven/IWalletRepository';
import { GetBalanceQuery } from './GetBalanceQuery';
import { GetBalanceResult } from './GetBalanceResult';
export class GetBalanceUseCase {
    constructor(
     private readonly walletRepository : IWalletRepository

    ){}
    async execute(query: GetBalanceQuery): Promise<GetBalanceResult> {
        const { userId } = query;
        const wallet = await this.walletRepository.findByUserId(userId);
        if (!wallet) {
            throw new Error("Wallet not found");
        }
        return new GetBalanceResult(
            wallet.userId,
            wallet.balance,
            (wallet as any)?.fullName
        );  

    }
}