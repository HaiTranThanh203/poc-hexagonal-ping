import { Ping } from "../domain/Ping";
import { IPingRepository } from "../ports/driven/IPingRepository";
import { IPingUseCase } from "../ports/driving/IPingUseCase";

export class PingService  implements IPingUseCase {
    private pingRepository : IPingRepository;

    constructor(pingRepository : IPingRepository) {
        this.pingRepository = pingRepository;
    }

    async getPing(): Promise<Ping> {
        const count =  await this.pingRepository.getPingCount();
        return new Ping (count);
    }

    async incrementPing(): Promise<Ping> {
        const currentCount =  await this.pingRepository.getPingCount();
        const newCount = currentCount + 1;
        const ping = new Ping (newCount);
        await this.pingRepository.save(ping);
        return ping;
    } 
}