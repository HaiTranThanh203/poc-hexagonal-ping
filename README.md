
#  Hexagonal Wallet - Refactored

> Được refactor thiết ké từ sử dụng "service " sang dùng "usecase "
# Những thay đổi chính
-Thay vì gộp hết logic để cho service xử lí đã tách nhỏ thành các usecase độc lập  


### 📂 Cấu trúc thư mục mới (Screaming Architecture)
src/core/use-cases/
 ├── deposit/                  #  MỌI THỨ VỀ NẠP TIỀN Ở ĐÂY
 │   ├── DepositCommand.ts     # Input: Chỉ chứa data nạp (có validate)
 │   ├── DepositResult.ts      # Output: Chỉ trả về data cần thiết
 │   ├── DepositUseCase.ts     # Logic: Xử lý nghiệp vụ
 │   └── DepositUseCase.spec.ts # Test: Test riêng biệt
 ├── withdraw/                 #  RÚT TIỀN
 ├── get-balance/              #  XEM SỐ DƯ
 └── get-history
# Hexagonal Architecture — Memo
## Tổng quan 
Hexagonal Architecture (hay còn được gọi là kiến trúc  Ports & Adapters) là 1 kiến trúc trong thiết kế phần mềm.
Hexagonal Architecture chia kiến trúc làm 2 phần riêng biệt  domain core (chứa logic - business/application) và infrastructure bên ngoài ví dụ ui , database .
và 2 phần này giao tiếp thông qua ports và adapters.
---

## Các khái niệm chính 
- **Domain (core)**: Business entities, value objects, domain services — core này không phụ thuộc vào bất kì framework hay hạ tầng nào 
- **Ports**:(cổng) là các class Interfaces giao tiếp trực tiếp với domain core ,và port luôn nằm trong core  ports chia làm 2 loại là :
           Driven ports : là các cổng tương tác core vs database 
           Driving ports : là các cổng nhận dữ liệu từ bên ngoài vdu client gửi 1 request cho server 
- **Adapters**: (Bộ chuyển đổi) Các triển khai cụ thể cho các hệ thống bên ngoài (bộ chuyển đổi cơ sở dữ liệu, bộ điều khiển HTTP, trình xử lý hàng đợi tin nhắn).
Các adapters giao tiếp vs core thông qua ports
- **Dependency Rule**: Các phụ thuộc đều phải hướng vào domain core nghĩa là trong thư mục src/core,TUYỆT ĐỐI KHÔNG ĐƯỢC viết dòng code nào import từ src/adapters
vaf Hexagonal Architecture sống chết dựa trên quy tắc: Dependency Rule (Mũi tên phụ thuộc hướng vào trong). giúp core không phụ thuộc vào Adapter 
(tìm hiểu thêm )- Nguyên tắc của sự phụ thuộc :
file A import file B =>  file A phụ thuộc vào file B ( nếu file B bị xóa , hay sửa đổi file B sẽ bị biên dịch lỗi ) dựa vào nguyên tắc đó áp dụng vào hexagon architecture ta có thể hiểu như sau : 
Code ở thư mục adapter được phép import từ core , nhưng code từ core không được import từ adapters , nếu ngược lại thì sẽ không còn là dependence rule nữa , nghiệp vụ lúc này sẽ phụ thuộc vào cơ sở hạ tầng.
vdu đúng : 
trong file src/adapters/driving/PingController.ts
ta có thể import import { IPingUseCase } from "../../../core/ports/driving/IPingUseCase";
export class PingController {
    // Controller sử dụng Interface của Core để định kiểu dữ liệu
    constructor(private pingUseCase: IPingUseCase) {} 
}
vdu import sai :
trong src/core import code trong adapters :
 Chỉ import các file nằm trong nội bộ folder 'core'
import { Ping } from "../../domain/Ping";
import { IPingUseCase } from "../ports/driving/IPingUseCase";
import { IPingRepository } from "../ports/driven/IPingRepository";

// ❌ KHÔNG HỀ CÓ dòng import nào từ folder 'adapters' như thế này:
// import { InMemoryPingRepository } from "../../adapters/driven/database/InMemoryPingRepository";

export class PingService implements IPingUseCase {
    // Service chỉ biết đến Interface, không biết class cụ thể bên ngoài
    constructor(private repository: IPingRepository) {} 
}
## Lợi ích 
-  VIệc chia tách core logic và external tech giúp không cần ràng buộc công nghệ chỉ cần quan tâm đến core ( vdu khi khởi tạo dư án chỉ cần quan tâm core trước mà không cần quan tâm database là mysql hay sql )
- Dễ dang mở rộng và maintain 
- - Dễ dàng kiểm thử (Testability): ??
## The disadvantages
- Tổ chức code sẽ phức tạp hơn 
---
## Cấu trúc của project 

- Cấu trúc chia làm 2 phần chính 
+ core (logic app) chứa các entities,ports(driven và driving) và ports 
+ adapters: Bộ chuyển đổi giao tiếp vs các phần bên ngoài bao gồm nhận api từ client và kết nối vs database thông qua các cổng. 
Bên cạnh đo có phần nối Dependency Injection (Tiêm sự phụ thuộc).
---
## So sánh Hexagonal Architecture (Kiến trúc Lục giác) và Clean Architecture 

** Điêm giống nhau: Cả hai đều tuân theo nguyên lý "Separation of Concerns" (Phân tách mối quan tâm) và đều nhằm giải quyết vấn đề phụ thuộc lẫn nhau trong code 
 - Dependency Rule (Quy tắc phụ thuộc): Cả hai đều tuân thủ nghiêm ngặt quy tắc: Phụ thuộc chỉ trỏ vào bên trong.
 - Độc lập (Independent)

** Điểm khác nhau 
. Hexagonal Architecture (Ports and Adapters) Chia ứng dụng thành 2 vùng rõ rệt: Inside (Trong) và Outside (Ngoài).
Cấu trúc:
+ Core: Chứa Business Logic.
+ Ports: Các Interface nằm ở biên giới của Core (cổng giao tiếp).
+ Adapters: Các implementation cụ thể nằm ở bên ngoài để kết nối với Ports.
Đặc điểm: Nó tập trung vào việc giao tiếp giữa ứng dụng và thế giới bên ngoài thông qua các cổng và Nó không quy định quá chặt chẽ bên trong Core phải chia lớp như thế nào.
B. Clean Architecture
 - Là sự tổng hợp và chi tiết hóa của Hexagonal và 1 vài kiến trúc khác .Nó chia hệ thống thành các vòng tròn đồng tâm cụ thể hơn.
- Cấu trúc: Quy định rõ ràng 4 lớp  
Entities: Enterprise Business Rules (Logic nghiệp vụ cốt lõi nhất).
Use Cases: Application Business Rules (Logic quy trình ứng dụng).
Interface Adapters: Controllers, Gateways, Presenters (Cầu nối).
Framework
Đặc điểm: quy định rất kỹ cấu trúc bên trong Core ,tách biệt rõ ràng giữa Entities (những object nghiệp vụ thuần túy) và Use Cases (hành động cụ thể của người dùng).


// sau khi scale dự án -> ptrien theo hướng viết test trước sau đó ms code 
## Scale dự án 
.scale dự án thành ví điện tử mini bao gồm các tính  năng :
+ nạp tiền 
+ rút tiền
+ xem số dư cá nhân 
+ xem tổng tài khoản
+ xem lịch sử nạp rút của 1 tài khoản  

## Tạo unit test
 Kiểm thử Service: WalletService (5 unit test - 17 trường hợp kiểm thử)

deposit (Nạp tiền)
     Thực hiện nạp tiền và tạo bản ghi giao dịch thành công.
     Báo lỗi nếu ví không tồn tại khi nạp tiền.
     Báo lỗi nếu số tiền nạp không dương (<= 0).
     Hoàn tác (rollback) số dư nếu quá trình lưu giao dịch thất bại.

withdrawMoney (Rút tiền)
     Thực hiện rút tiền và tạo bản ghi giao dịch thành công.
     Báo lỗi nếu số dư không đủ.
     Báo lỗi nếu ví không tồn tại khi rút tiền.
     Báo lỗi nếu số tiền rút không dương (<= 0).

getWalletByUser (Lấy thông tin ví theo User)
     Trả về chính xác số dư hiện tại.
     Báo lỗi nếu không tìm thấy ví để kiểm tra số dư.
     Báo lỗi nếu `userId` đầu vào không hợp lệ.

getAllWallets (Lấy danh sách tất cả ví)**
     Trả về danh sách toàn bộ các ví.

getTransactionHistory (Lấy lịch sử giao dịch)**
     Trả về lịch sử giao dịch của người dùng.
     Trả về mảng rỗng nếu không tìm thấy giao dịch nào.
     Chuyển tiếp lỗi từ repository nếu có sự cố.
     Báo lỗi nếu `userId` không hợp lệ.
***  Cập nhật refactor code theo hướng usecase 
chia service theo hướng truyền thống thành usecase .MỖi use case bao gồm 3 phần (DTO-res and req and usecase )
