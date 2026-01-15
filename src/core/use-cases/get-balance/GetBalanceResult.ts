export class GetBalanceResult {
    constructor (
        public readonly userId: string,
        public readonly balance: number,
        public readonly fullName?: string
    ) {}
}