# Stage 1: Build
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build && \
    find /app/out -name '__next.*' -exec rm -rf {} + && \
    find /app/out -type d -empty -delete


# Stage 2: Nginx
FROM nginx:stable-alpine

COPY --from=build /app/out /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]