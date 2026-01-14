export enum TransactionType {
    DEPOSIT = 'DEPOSIT',
    WITHDRAWAL = 'WITHDRAWAL',
}

export class Transaction {
    public readonly id:string;
    public readonly userId: string;
    public readonly amount:  number;
    public readonly type: TransactionType;
    public readonly createdAt: Date;
    
    constructor(id: string, userId: string, amount: number, type: TransactionType, createdAt: Date) {
        this.id = id;
        this.userId = userId;
        this.amount = amount;
        this.type = type;
        this.createdAt = createdAt;
    }
}