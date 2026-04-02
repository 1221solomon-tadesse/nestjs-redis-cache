# 🚀 NestJS Redis Cache Service

A high-performance caching solution using **NestJS** and **Redis**. Boost your API speed by implementing the Cache-Aside pattern!

## ✨ Features
- **⚡ Super Fast**: Sub-millisecond response times for cached hits.
- **🚦 Rate Limiting**: Global API protection (10 requests/min default) using `@nestjs/throttler`.
- **🔄 Auto-Populate**: Intelligent `getOrSet` wrapper.
- **🗑 Manual Invalidation**: Easy cache clearing for data consistency.
- **🛠 Reusable**: Simple pattern for any project.

## 📚 Guides
Learn more about the concepts implemented in this application:
- [📖 Redis Cache Guide](./REDIS_CACHE_GUIDE.md) - Understanding the Cache-Aside pattern.
- [🚨 Rate Limiting Guide](./RATE_LIMITING_GUIDE.md) - How we protect the API from spam.

## 🛠 Quick Start

1. **Clone the repo**
2. **Install deps**: `npm install` (or `pnpm install`)
3. **Start Redis**: Ensure Redis is running on `127.0.0.1:6379`.
4. **Run**: `npm run start:dev`

## 🧪 Try it Out
- **GET** `/test` - First time (MISS), then subsequent (HIT).
- **DELETE** `/test` - Clear the cache.
- Send **11 requests in a minute** to trigger the **429 Too Many Requests** rate limit.

## 🧠 How it Works

The system follows a simple **"Check-then-Run"** pattern (Cache-Aside):

1.  **Check Cache**: Look for data in Redis using a unique key.
2.  **Hit**: Use it immediately—skipping the "real work". 🚀
3.  **Miss**: Run the expensive code (DB call, calc, etc.), save to Redis, and return result.
4.  **Auto-Expiry**: Data is automatically removed after a set time (TTL) to stay fresh.
