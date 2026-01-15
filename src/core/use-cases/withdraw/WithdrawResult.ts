export class WithdrawResults {
    public readonly userId: string;
    public readonly newBalance: number;
    public readonly oldBalance?: number;
    public readonly amountWithdrawn: number;
    public readonly fullName?: string;
    public readonly timestamp: Date;
    public readonly transactionId: string;
    
    constructor(
        userId: string,
        newBalance: number,
        oldBalance: number | undefined,
        amountWithdrawn: number,
        fullName: string | undefined,
        timestamp: Date,
        transactionId: string
    ) {
        this.userId = userId;
        this.newBalance = newBalance;
        this.oldBalance = oldBalance;
        this.amountWithdrawn = amountWithdrawn;
        this.fullName = fullName;
        this.timestamp = timestamp;
        this.transactionId = transactionId;         
        } 
    }