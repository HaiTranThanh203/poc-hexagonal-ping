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

## Tạo unit test
- Viết unit có 2 case để test service trong core xem có hoạt động đúng logic không? sử dụng jest 
case 1 : get gia tri 
case 2 : post và  count +1 

Cầu hỏi : 
1 .Tại sao nó lại dễ test hơn ? có phải tách riêng ra thì test service (logic dễ hơn mà ko cần quan tâm db ??)
2. Hexagon có phải là clean architecture không ?
3.KHi mà muốn phát triển thêm thì có phải đi từ core ( nghiệp vụ ) theo đúng dependency rule ? sửa core => ports 
 
