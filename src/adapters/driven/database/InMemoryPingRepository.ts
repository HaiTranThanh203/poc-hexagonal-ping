import { Ping } from "../../../core/domain/Ping";
import { IPingRepository } from "../../../core/ports/driven/IPingRepository";

export class InMemoryPingRepository implements IPingRepository {
    private pingCount: number;

    constructor() {
        this.pingCount = 0;
    };

    async getPingCount(): Promise<number> {
        return this.pingCount;
    }
;
    async save(ping: Ping): Promise<void> {
        this.pingCount = ping.count;
    }
}