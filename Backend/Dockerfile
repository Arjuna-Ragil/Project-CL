# Tahap 1: Builder (Masak Codingan jadi Binary)
FROM golang:alpine AS builder
WORKDIR /app

# Copy file dependency dulu biar cache hemat kuota
COPY go.mod ./
COPY go.sum ./
RUN go mod download

# Copy semua codingan dan Build
COPY . .
# Build aplikasi jadi file binary namanya 'server'
RUN CGO_ENABLED=0 GOOS=linux go build -o server .

# Tahap 2: Runner (Wadah Kecil buat Jalanin App)
FROM alpine:latest
RUN apk add --no-cache tzdata
WORKDIR /app

# Ambil hasil build dari Tahap 1
COPY --from=builder /app/server .
# Copy file .env juga (PENTING biar connect DB)
COPY .env .

# Buka Port 8080 (Sesuaikan kalau main.go kamu pakai port lain)
EXPOSE 8080

# Jalankan aplikasi
CMD ["./server"]