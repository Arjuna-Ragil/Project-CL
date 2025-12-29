# Tahap 1: Build React/Vite jadi HTML/JS Static
FROM node:18-alpine AS builder
WORKDIR /app

# Copy package.json dulu biar install npm irit waktu
COPY package*.json ./
RUN npm install

# Copy semua source code frontend
COPY . .
# Perintah build (Vite biasanya akan bikin folder 'dist')
RUN npm run build

# Tahap 2: Serve pakai Nginx (Web Server Ringan)
FROM nginx:alpine

# Copy hasil build (folder dist) ke tempat Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Config Nginx biar React Router aman (kalau di-refresh gak error 404)
RUN echo 'server { listen 80; root /usr/share/nginx/html; index index.html; location / { try_files $uri $uri/ /index.html; } }' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]