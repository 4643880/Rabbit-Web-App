FROM node:20.20.2-alpine

WORKDIR /app

RUN npm install -g pnpm

COPY pnpm-lock.yaml .
COPY pnpm-workspace.yaml .
COPY package.json .

COPY frontend/package.json ./frontend/package.json

RUN pnpm install

COPY frontend ./frontend

WORKDIR /app/frontend

EXPOSE 5173

CMD ["pnpm", "dev", "--host"]
