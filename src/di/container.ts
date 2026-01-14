import { MongoWalletRepository } from './../adapters/driven/MongoWalletRepository';
import { InMemoryPingRepository } from "../adapters/driven/InMemoryPingRepository";
import { PingService } from "../core/services/PingService";
import { PingController } from "../adapters/driving/api/PingController";
import { MongoPingRepository } from "../adapters/driven/MongoPingRepository";
import { WalletService } from '../core/services/WalletService';
import { WalletController } from '../adapters/driving/api/WalletController';
import { MongoTransactionRepository } from '../adapters/driven/MongoTransactionRepository';

// Hàm này đóng vai trò là "Container" chứa tất cả các dependencies
export const initDependencies = () => {
  // 1. Driven Adapter
  // const pingRepository = new InMemoryPingRepository();

  const pingRepository = new MongoPingRepository();
  const mongoWalletRepository = new MongoWalletRepository();
  const mongoTransactionRepository = new MongoTransactionRepository();

  

  // 2. Core Service
  const pingService = new PingService(pingRepository);
  const walletService = new WalletService(
    mongoWalletRepository,
    mongoTransactionRepository
  );

  // 3. Driving Adapter
  const pingController = new PingController(pingService);
  const walletController = new WalletController(walletService);

  return {
    pingController,
    walletController,
  };
};