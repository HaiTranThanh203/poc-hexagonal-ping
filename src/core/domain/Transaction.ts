export enum TransactionType {
    DEPOSIT = 'DEPOSIT',
    WITHDRAWAL = 'WITHDRAWAL',
}

export class Transaction {
    public readonly id:string;
    public readonly userId: string;
    public readonly amount:  number;
    public readonly type: TransactionType;
    
    constructor(id: string, userId: string, amount: number, type: TransactionType) {
        this.id = id;
        this.userId = userId;
        this.amount = amount;
        this.type = type;
    }
}