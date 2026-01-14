import { WalletService } from "./WalletService";
import { Wallet } from "../domain/Wallet";
import { TransactionType } from "../domain/Transaction";

// 1. Tạo Mock test
const mockWalletRepo = {
  findByUserId: jest.fn(),
  save: jest.fn(),
  findAll: jest.fn(),
  updateBalance: jest.fn(),
};

const mockTransactionRepo = {
  save: jest.fn(),
  findHistoryByUserId: jest.fn(),
};

describe("WalletService", () => {
  let service: WalletService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new WalletService(
      mockWalletRepo as any,
      mockTransactionRepo as any
    );
  });
  //CASE TEST DEPOSIT
  //bao gom ca tai khoan ton tai, so tien nap hop le, khong ton tai, so tien nap khong hop le

  describe("deposit", () => {
    it("should deposit amount and create transaction record", async () => {
      const userId = "user-123";
      const initialBalance = 500;
      const depositAmount = 200;

      mockWalletRepo.findByUserId.mockResolvedValue(
        new Wallet(userId, initialBalance)
      );

      const result = await service.depositMoney(userId, depositAmount);

      expect(result.balance).toBe(700);
      expect(mockWalletRepo.updateBalance).toHaveBeenCalledWith(userId, 700);
      expect(mockTransactionRepo.save).toHaveBeenCalledWith(
        expect.objectContaining({
          userId,
          amount: depositAmount,
          type: TransactionType.DEPOSIT,
        })
      );
    });
    // case tai khoan khong ton tai
    it("should throw error if wallet does not exist on deposit", async () => {
      mockWalletRepo.findByUserId.mockResolvedValue(null);

      await expect(service.depositMoney("unknown-user", 100)).rejects.toThrow(
        "Wallet not found"
      );
    });
    // case so tien nap vao khong hop le
    it("should throw error if deposit amount is non-positive", async () => {
      const userId = "user-123";
      mockWalletRepo.findByUserId.mockResolvedValue(new Wallet(userId, 500));

      await expect(service.depositMoney(userId, 0)).rejects.toThrow(
        "Deposit amount must be positive not zero"
      );

      await expect(service.depositMoney(userId, -100)).rejects.toThrow(
        "Deposit amount must be positive not negative number"
      );
    });
    // case rollback neu luu transaction bi loi
    it("should rollback balance if saving transaction fails", async () => {
      const userId = "user-123";
      const initialBalance = 500;
      const depositAmount = 200;

      // 1. Giả lập Wallet tìm thấy OK
      mockWalletRepo.findByUserId.mockResolvedValue(
        new Wallet(userId, initialBalance)
      );
      
      // 2. Giả lập lưu Ví thành công
      mockWalletRepo.updateBalance.mockResolvedValue(new Wallet(userId, 700));
        // 3. NHƯNG: Giả lập lưu Transaction bị lỗi (Ví dụ: DB chết)

        mockTransactionRepo.save.mockRejectedValue(
        new Error("Transaction DB Error")
        );
        // 4. Act: Gọi hàm nạp tiền -> Mong đợi nó ném lỗi ra ngoài
        await expect(
        service.depositMoney(userId, depositAmount)
        ).rejects.toThrow("Transaction DB Error");
        // 5. Assert (Quan trọng nhất): Kiểm tra xem có Rollback không?
        // Lần 1: Cộng tiền (500 + 200 = 700)
        expect(mockWalletRepo.updateBalance).toHaveBeenNthCalledWith(
        1,
        userId,
        700
        );
        // Lần 2: PHẢI HOÀN TIỀN (Rollback) về lại 500
        expect(mockWalletRepo.updateBalance).toHaveBeenNthCalledWith(
        2,
        userId,
        500
        );
    });
  });
  // test case for WITHDRAW (rut tien)
  describe("withdrawMoney", () => {
    it("should withdraw amount and create transaction record", async () => {
      const userId = "user-123";
      const initialBalance = 1000;
      const withdrawAmount = 300;

      mockWalletRepo.findByUserId.mockResolvedValue(
        new Wallet(userId, initialBalance)
      );

      const result = await service.withdrawMoney(userId, withdrawAmount);
      expect(result.balance).toBe(700);
      expect(mockWalletRepo.updateBalance).toHaveBeenCalledWith(userId, 700);
      expect(mockTransactionRepo.save).toHaveBeenCalledWith(
        expect.objectContaining({
          userId,
          amount: withdrawAmount,
          type: TransactionType.WITHDRAWAL,
        })
      );
    });
    //case tai khoan rut qua tien trong vi
    it("should throw error if balance is insufficient", async () => {
      const userId = "user-123";
      mockWalletRepo.findByUserId.mockResolvedValue(new Wallet(userId, 100));

      await expect(service.withdrawMoney(userId, 500)).rejects.toThrow(
        "Insufficient funds"
      );

      expect(mockWalletRepo.updateBalance).not.toHaveBeenCalled();
      expect(mockTransactionRepo.save).not.toHaveBeenCalled();
    });
    // case tai khoan khong ton tai
    it("should throw error if wallet does not exist on withdrawal", async () => {
      mockWalletRepo.findByUserId.mockResolvedValue(null);

      await expect(service.withdrawMoney("unknown-user", 100)).rejects.toThrow(
        "Wallet not found"
      );
    });
    // case so tien rut khong hop le
    it("should throw error if withdraw amount is non-positive", async () => {
      const userId = "user-123";
      mockWalletRepo.findByUserId.mockResolvedValue(new Wallet(userId, 500));

      await expect(service.withdrawMoney(userId, 0)).rejects.toThrow(
        "Withdraw amount must be positive not zero"
      );

      await expect(service.withdrawMoney(userId, -100)).rejects.toThrow(
        "Withdraw amount must be positive not negative number"
      );
    });
    // case rollback neu luu transaction bi loi
    it("should rollback balance if saving transaction fails", async () => {
      const userId = "user-123";
      const initialBalance = 1000;
      const withdrawAmount = 300;

      // 1. Giả lập Wallet tìm thấy OK
      mockWalletRepo.findByUserId.mockResolvedValue(
        new Wallet(userId, initialBalance)
      );

      // 2. Giả lập lưu Ví thành công
      mockWalletRepo.updateBalance.mockResolvedValue(new Wallet(userId, 700));

      // 3. NHƯNG: Giả lập lưu Transaction bị lỗi (Ví dụ: DB chết)
      mockTransactionRepo.save.mockRejectedValue(
        new Error("Transaction DB Error")
      );

      // 4. Act: Gọi hàm rút tiền -> Mong đợi nó ném lỗi ra ngoài
      await expect(
        service.withdrawMoney(userId, withdrawAmount)
      ).rejects.toThrow("Transaction DB Error");
      // 5. Assert (Quan trọng nhất): Kiểm tra xem có Rollback không?
      // Lần 1: Trừ tiền (1000 - 300 = 700)
      expect(mockWalletRepo.updateBalance).toHaveBeenNthCalledWith(
        1,
        userId,
        700
      );

      // Lần 2: PHẢI HOÀN TIỀN (Rollback) về lại 1000
      expect(mockWalletRepo.updateBalance).toHaveBeenNthCalledWith(
        2,
        userId,
        1000
      );
    });
  });
  /// test case for lay so du
  describe("getBalance", () => {
    it("should return the correct balance", async () => {
      const userId = "user-123";
      mockWalletRepo.findByUserId.mockResolvedValue(
        new Wallet(userId, 1234.56)
      );

      const user = await service.getWalletByUserId(userId);

      expect(user.balance).toBe(1234.56);
      expect(mockWalletRepo.findByUserId).toHaveBeenCalledWith(userId);
    });

    it("should throw error if wallet not found for balance check", async () => {
      mockWalletRepo.findByUserId.mockResolvedValue(null);

      await expect(service.getWalletByUserId("unknown-user")).rejects.toThrow(
        "Wallet not found"
      );
    });
  });

  // test case for getAllWallets
  describe("getAllWallets", () => {
    it("should return all wallets", async () => {
      const wallets = [new Wallet("user-1", 100), new Wallet("user-2", 200)];
      mockWalletRepo.findAll.mockResolvedValue(wallets);

      const result = await service.getAllWallets();

      expect(result).toEqual(wallets);
      expect(mockWalletRepo.findAll).toHaveBeenCalled();
    });
  });
  // test case for getTransactionHistory
  describe("getTransactionHistory", () => {
    //happy case
    it("should return transaction history for user", async () => {
      const userId = "user-123";
      const transactions = [
        { id: "tx-1", userId, amount: 100, type: TransactionType.DEPOSIT },
        { id: "tx-2", userId, amount: 50, type: TransactionType.WITHDRAWAL },
      ];
      mockTransactionRepo.findHistoryByUserId.mockResolvedValue(transactions);

      const result = await service.getTransactionHistory(userId);

      expect(result).toEqual(transactions);
      expect(mockTransactionRepo.findHistoryByUserId).toHaveBeenCalledWith(
        userId
      );
    });
    // case transaction history is empty
    it("should return an empty array if no transactions found", async () => {
      const userId = "user-123";
      mockTransactionRepo.findHistoryByUserId.mockResolvedValue([]);

      const result = await service.getTransactionHistory(userId);

      expect(result).toEqual([]);
      expect(mockTransactionRepo.findHistoryByUserId).toHaveBeenCalledWith(
        userId
      );
    });
    // case repository throws error
    it("should propagate error from repository", async () => {
      const userId = "user-123";
      mockTransactionRepo.findHistoryByUserId.mockRejectedValue(
        new Error("Database error")
      );

      await expect(service.getTransactionHistory(userId)).rejects.toThrow(
        "Database error"
      );
    });
    // case invalid userId input
    it("should throw error for invalid userId", async () => {
      await expect(service.getTransactionHistory("")).rejects.toThrow(
        "Invalid userId"
      );
    });
  });
});
