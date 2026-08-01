# Stage 1: Build
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build


# Stage 2: Menyajikan aplikasi dengan Nginx
FROM nginx:alpine

# Menyalin hasil build dari stage sebelumnya
COPY --from=build /app/dist /usr/share/nginx/html

# TAMBAHKAN BARIS INI: Timpa konfigurasi default Nginx dengan konfigurasi baru kita
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]