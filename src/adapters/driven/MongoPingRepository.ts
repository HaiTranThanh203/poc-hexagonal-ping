import { Ping } from "../../core/domain/Ping";
import { IPingRepository } from "../../core/ports/driven/IPingRepository";
import { PingModel } from "./database/schemas/PingModel";

export class MongoPingRepository implements IPingRepository {

    // Lấy số đếm hiện tại
    async getPingCount(): Promise<number> {
        // Lấy document đầu tiên tìm thấy
        const doc = await PingModel.findOne();
        
        // Nếu có thì trả về count, nếu chưa có (lần đầu chạy) thì trả về 0
        return doc ? doc.count : 0;
    }

   
    async save(ping: Ping): Promise<void> {
        
        
        await PingModel.findOneAndUpdate(
            {},
            { count: ping.count }, 
            { upsert: true } 
        );
        
    } 
}