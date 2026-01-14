export class Wallet {
    public readonly balance: number;
    public readonly userId: string;
    
    constructor(userId: string, balance: number) {
        this.userId = userId;
        this.balance = balance;
    }
}