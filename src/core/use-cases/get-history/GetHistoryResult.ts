
export interface TransactionItem {
  id: string;
  amount: number;
  type: string;
  date: Date;
}

export class GetHistoryResult {
  constructor(
    public readonly userId: string,
    public readonly transactions: TransactionItem[] 
  ) {}
}