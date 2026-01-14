# Sử dụng Node.js
FROM node:18-alpine

# Tạo thư mục làm việc
WORKDIR /app

# Copy package.json và cài dependencies
COPY package*.json ./
RUN npm install

# Copy toàn bộ code vào
COPY . .

# (Tùy chọn) Cài ts-node để chạy trực tiếp hoặc build ra JS
RUN npm install -D ts-node typescript

# Mở port
EXPOSE 3000

# Lệnh chạy App (Dùng App Entrypoint của bạn)
CMD ["npx", "ts-node", "src/app.ts"]