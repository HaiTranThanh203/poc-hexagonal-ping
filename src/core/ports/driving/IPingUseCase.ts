import {Ping
} from "../../domain/Ping";

export interface IPingUseCase {
    getPing(): Promise<Ping>;
    incrementPing(): Promise<Ping>;
}