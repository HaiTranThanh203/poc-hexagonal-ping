import { Ping } from "../../domain/Ping";

export interface IPingRepository {  
    getPingCount(): Promise<number>;
    save(ping :Ping): Promise<void>;
}