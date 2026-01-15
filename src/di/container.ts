import { MongoWalletRepository } from './../adapters/driven/MongoWalletRepository';
import { InMemoryPingRepository } from "../adapters/driven/InMemoryPingRepository";
import { PingService } from "../core/services/PingService";
import { PingController } from "../adapters/driving/api/PingController";
import { MongoPingRepository } from "../adapters/driven/MongoPingRepository";
import { WalletService } from '../core/services/WalletService';
import { WalletController } from '../adapters/driving/api/WalletController';
import { MongoTransactionRepository } from '../adapters/driven/MongoTransactionRepository';
import { DepositUseCase } from '../core/use-cases/deposit/DepositUseCase';
import { WithdrawUseCase } from '../core/use-cases/withdraw/WithdrawUseCase';
import { GetBalanceUseCase } from '../core/use-cases/get-balance/GetBalanceUseCase';
import { GetHistoryUseCase } from '../core/use-cases/get-history/GetHistoryUseCase';

// Hàm này đóng vai trò là "Container" chứa tất cả các dependencies
export const initDependencies = () => {
  // 1. Driven Adapter
  // const pingRepository = new InMemoryPingRepository();

  const pingRepository = new MongoPingRepository();
  const mongoWalletRepository = new MongoWalletRepository();
  const mongoTransactionRepository = new MongoTransactionRepository();

  const depositUseCase = new DepositUseCase(mongoWalletRepository, mongoTransactionRepository);
  const withdrawUseCase = new WithdrawUseCase(mongoWalletRepository, mongoTransactionRepository);
  const getBalanceUseCase = new GetBalanceUseCase(mongoWalletRepository);
  const getHistoryUseCase = new GetHistoryUseCase(mongoTransactionRepository);


  // 2. Core Service
  const pingService = new PingService(pingRepository);
 

  // 3. Driving Adapter
  const pingController = new PingController(pingService);
  const walletController = new WalletController(depositUseCase, withdrawUseCase, getBalanceUseCase, getHistoryUseCase);

  return {
    pingController,
    walletController,
  };
};