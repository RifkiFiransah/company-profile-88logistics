# Stage 1: Build
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build


# Stage 2: Menyajikan aplikasi dengan Nginx
FROM nginx:stable-alpine

# PERBAIKAN: Diubah dari /usr/src/app/dist menjadi /app/dist agar sesuai dengan WORKDIR di atas
COPY --from=build /app/dist /usr/share/nginx/html

# Timpa konfigurasi default Nginx dengan konfigurasi baru kita
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]