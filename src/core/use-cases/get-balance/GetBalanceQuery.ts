export class GetBalanceQuery {
  public readonly userId: string;

  constructor(userId: string) {
    if (!userId) throw new Error("UserId is required");
    this.userId = userId;
  }
}