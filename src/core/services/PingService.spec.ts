import { PingService } from "./PingService";
import { IPingRepository } from "../ports/driven/IPingRepository";
import { Ping } from "../domain/Ping";

describe('PingService', () => {
  let pingService: PingService;
  let mockRepository: jest.Mocked<IPingRepository>;

  // Chạy trước mỗi test case để reset lại môi trường
  beforeEach(() => {
    // 1. TẠO MOCK IPingRepository
    mockRepository = {
      getPingCount: jest.fn(), 
      save: jest.fn(),         
    };

    // 2, GOI PingService với mock repository
    pingService = new PingService(mockRepository);
  });

  it('should return current count from repository', async () => {
    // Setup: Giả sử trong DB đang có số 10
    mockRepository.getPingCount.mockResolvedValue(10);

    // Act: Gọi hàm của Service
    const result = await pingService.getPing();

    // Assert: Kiểm tra kết quả
    expect(result.count).toBe(10); // Hy vọng nhận về 10

  });

  // --- TEST CASE 2 --- ping count + 1 va luu lai
  it('should increment count and save to repository', async () => {
    // Setup: Giả sử DB đang có số 5
    mockRepository.getPingCount.mockResolvedValue(5);

    await pingService.incrementPing();

    // 1. Kiểm tra xem hàm save có được gọi không?
    expect(mockRepository.save).toHaveBeenCalledTimes(1);
    
    // 2. Kiểm tra xem nó lưu Số 6 không
    const capturedPing = mockRepository.save.mock.calls[0][0];
    expect(capturedPing.count).toBe(6); // 5 + 1 phải bằng 6
  });
});