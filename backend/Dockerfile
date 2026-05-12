FROM node:20.20.2-alpine

WORKDIR /app

RUN npm install -g pnpm

COPY pnpm-lock.yaml .
COPY pnpm-workspace.yaml .
COPY package.json .

COPY backend/package.json ./backend/package.json

RUN pnpm install

COPY backend ./backend

WORKDIR /app/backend

EXPOSE 5000

CMD ["pnpm", "dev"]
