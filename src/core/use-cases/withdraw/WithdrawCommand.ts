export class WithdrawCommand {
    public readonly userId: string;
    public readonly amount: number;
    
    constructor(userId: string, amount: number) {
        if (!userId) {
            throw new Error("User not found");
        }
        if (amount <= 0) {
            throw new Error("Withdrawal amount must be positive");
        }
        this.userId = userId;
        this.amount = amount;
    }
}