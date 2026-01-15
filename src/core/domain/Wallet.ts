export class Wallet {
    public readonly balance: number;
    public readonly userId: string;
    public readonly fullName?: string;
    
    constructor(userId: string, balance: number, fullName?: string) {
        this.userId = userId;
        this.balance = balance;
        this.fullName = fullName;
    }
    
}