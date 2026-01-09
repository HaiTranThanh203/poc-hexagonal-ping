import { InMemoryPingRepository } from "../adapters/driven/database/InMemoryPingRepository";
import { PingService } from "../core/services/PingService";
import { PingController } from "../adapters/driving/api/PingController";

// Hàm này đóng vai trò là "Container" chứa tất cả các dependencies
export const initDependencies = () => {
  // 1. Driven Adapter
  const pingRepository = new InMemoryPingRepository();

  // 2. Core Service
  const pingService = new PingService(pingRepository);

  // 3. Driving Adapter
  const pingController = new PingController(pingService);

  return {
    pingController,
  };
};