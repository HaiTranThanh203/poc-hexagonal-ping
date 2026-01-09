import { IPingUseCase } from "../../../core/ports/driving/IPingUseCase";
import { Request, Response } from "express";
export class PingController {
    constructor(
        private pingUseCase: IPingUseCase  
    ) {}
    //
   // xu li yeu cau getPing

    async getPing(req: Request , res: Response): Promise<void> {
        try {
            const ping = await this.pingUseCase.getPing();
            res.status(200).json({ count: ping.count });
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    }   
    // xu li yeu cau incrementPing
    async sendPing(req: Request , res: Response): Promise<void> {
        try {
            const ping = await this.pingUseCase.incrementPing();
            res.status(200).json({ count: ping.count });
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    } 
}   