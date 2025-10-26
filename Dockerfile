# 1단계: 프론트 빌드
FROM node:18 AS build

WORKDIR /app

COPY ./src ./src
COPY ./public ./public
COPY ./package.json .
COPY ./package-lock.json .
COPY .env .env


RUN npm install
RUN npm run build

# 2단계: 백엔드 실행
FROM node:18

WORKDIR /app

COPY ./backend ./backend
COPY ./backend/package.json ./backend/package-lock.json ./

# ✅ CRA 기준: build 폴더로 변경
COPY --from=build /app/build ./public

RUN npm install

EXPOSE 3000

CMD ["node", "backend/server.js"]

