# Hexagonal Architecture — Memo

## Overview ✅
Hexagonal Architecture (a.k.a. Ports & Adapters) focuses on isolating the business/domain logic from external concerns (UI, DB, network, etc.). The domain core exposes **ports** (interfaces) and the outside world implements **adapters** that call those ports or are called by them.

---

## Core Concepts 🔧
- **Domain (core)**: Business entities, value objects, domain services — **no dependencies on frameworks or infrastructure**.
- **Ports**: Interfaces that express behaviors the core needs (driven ports) or exposes (driving ports).
           Driven ports ( nhận )
           Driving ports (gửi )
- **Adapters**: Concrete implementations for external systems (DB adapter, HTTP controller, message queue handler).
- **Dependency Rule**: Dependencies point inward toward the domain.
    Dependency Rule có nghĩa là: Trong thư mục src/core,TUYỆT ĐỐI KHÔNG ĐƯỢC viết dòng code nào import từ src/adapters

---

## The Benefits 
- The core logic is independent of any external technology ( that mean we just focus on logic , ìf you want to change database from nosql to sql , it was also unaffected 
- Easy to expand and maintain 
- Dễ dàng kiểm thử (Testability): ??
-  
## The disadvantages
- Organizing complex code takes more time

## ASCII Diagram 💡

    [External System]
          ↑
       Adapter (driven)
          ↑
        Port (interface)
          ↑
        Core / Domain
          ↓
       Port (interface)
          ↓
    Adapter (driving) -> [External System]

---

## Mapping to this repo 🔍
Based on your project structure:

- `src/core/` → domain entities, services, ports, and use-cases
- `src/adapters/driven/` → DB, external API clients, other infra (implement driven ports)
- `src/adapters/driving/api/` → HTTP controllers or CLI (implement driving ports)
- `src/app.ts` → application wiring / composition root (assemble adapters + core)

---
## Compare Hexagonal Architecture (Kiến trúc Lục giác) và Clean Architecture 

** Similarities (Core):Cả hai đều tuân theo nguyên lý "Separation of Concerns" (Phân tách mối quan tâm) và đều nhằm giải quyết vấn đề phụ thuộc lẫn nhau trong code (Spaghetti code).

 - Dependency Rule (Quy tắc phụ thuộc): Cả hai đều tuân thủ nghiêm ngặt quy tắc: Phụ thuộc chỉ trỏ vào bên trong.

 - Độc lập (Independent)
Testability

** Differences (Approach & Details)
. Hexagonal Architecture (Ports and Adapters)
Tư duy chính: Chia ứng dụng thành 2 vùng rõ rệt: Inside (Trong) và Outside (Ngoài).
Cấu trúc:
Core: Chứa Business Logic.
Ports: Các Interface nằm ở biên giới của Core (cổng giao tiếp).
Adapters: Các implementation cụ thể nằm ở bên ngoài để kết nối với Ports.
Đặc điểm: Nó tập trung vào việc giao tiếp giữa ứng dụng và thế giới bên ngoài thông qua các cổng. Nó không quy định quá chặt chẽ bên trong Core phải chia lớp như thế nào.
B. Clean Architecture
Tư duy chính: Là sự tổng hợp và chi tiết hóa của Hexagonal, Onion Architecture, v.v. Nó chia hệ thống thành các vòng tròn đồng tâm cụ thể hơn.
Cấu trúc: Quy định rõ ràng 4 lớp (thường thấy):
Entities: Enterprise Business Rules (Logic nghiệp vụ cốt lõi nhất).
Use Cases: Application Business Rules (Logic quy trình ứng dụng).
Interface Adapters: Controllers, Gateways, Presenters (Cầu nối).
Framework
Đặc điểm: Nó quy định rất kỹ cấu trúc bên trong Core. Nó tách biệt rõ ràng giữa Entities (những object nghiệp vụ thuần túy) và Use Cases (hành động cụ thể của người dùng).



