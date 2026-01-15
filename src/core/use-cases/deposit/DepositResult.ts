export class DepositResult {
    public readonly userId: string;
    public readonly newBalance: number;
    public readonly amountDeposited: number;
    public readonly fullName?: string;
    public readonly timestamp: Date;
    public readonly transactionId: string;
    
    constructor(
        userId: string,
        newBalance: number,
        amountDeposited: number,
        fullName: string | undefined,
        timestamp: Date,
        transactionId: string
    ) {
        this.userId = userId;
        this.newBalance = newBalance;
        this.amountDeposited = amountDeposited;
        this.fullName = fullName;
        this.timestamp = timestamp;
        this.transactionId = transactionId;
    }
}