# ⬢ Hexagonal Ping Counter (Ports & Adapters)

Dự án này là một ví dụ minh họa (Proof of Concept) về **Hexagonal Architecture** (hay còn gọi là Ports and Adapters) sử dụng **Node.js**, **TypeScript** và **Express**.

Mục tiêu của dự án là xây dựng một ứng dụng đếm số (Ping Counter) đơn giản nhưng tuân thủ nghiêm ngặt quy tắc tách biệt giữa **Core Domain** (Nghiệp vụ) và **Infrastructure** (Hạ tầng).

## 🌟 Tính năng
- **Clean Architecture:** Tách biệt hoàn toàn logic nghiệp vụ khỏi Database và Web Framework.
- **Dependency Rule:** Core không phụ thuộc vào Adapters. Adapters phụ thuộc vào Core.
- **Dependency Injection:** Sử dụng DI để nối các thành phần (Wired up thủ công, không dùng framework magic).
- **Technology Agnostic:** Dễ dàng thay thế Express bằng NestJS/Fastify hoặc thay In-Memory DB bằng MySQL/MongoDB mà không sửa Core.

## 🛠 Công nghệ sử dụng
- **Runtime:** Node.js
- **Language:** TypeScript
- **Web Framework:** Express.js
- **Architecture:** Hexagonal (Ports & Adapters)

## 📂 Cấu trúc dự án
Cấu trúc thư mục được tổ chức theo nguyên lý "Inside-Out":

```text
src/
├── core/                       # 🛡️ THE CORE (Nghiệp vụ cốt lõi)
│   ├── domain/                 # Chứa Entities (VD: Ping object)
│   ├── ports/                  # Chứa Interfaces (Hợp đồng giao tiếp)
│   │   ├── driving/            # Input Ports (Use Cases)
│   │   └── driven/             # Output Ports (Repositories)
│   └── services/               # Logic xử lý chính (Implement UseCases)
│
├── adapters/                   # 🔌 THE ADAPTERS (Cơ sở hạ tầng)
│   ├── driving/                # Primary Adapters (Đầu vào)
│   │   └── api/                # REST Controller (Express)
│   └── driven/                 # Secondary Adapters (Đầu ra)
│       └── database/           # Database Implementation (In-Memory)
│
├── di/                         # 🏗️ DEPENDENCY INJECTION
│   └── container.ts            # Nơi khởi tạo và đấu nối các dây dẫn
│
└── app.ts                      # 🚀 Entry Point (Khởi động Server)