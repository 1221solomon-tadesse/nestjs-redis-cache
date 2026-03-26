# 🚀 NestJS Redis Cache Service

A high-performance caching solution using **NestJS** and **Redis**. Boost your API speed by implementing the Cache-Aside pattern!

## ✨ Features
- **⚡ Super Fast**: Sub-millisecond response times for cached hits.
- **🔄 Auto-Populate**: Intelligent `getOrSet` wrapper.
- **🗑 Manual Invalidation**: Easy cache clearing for data consistency.
- **🛠 Reusable**: Simple pattern for any project.

## 🛠 Quick Start

1. **Clone the repo**
2. **Install deps**: `npm install`
3. **Start Redis**: Ensure Redis is running on `127.0.0.1:6379`.
4. **Run**: `npm run start:dev`

## 🧪 Try it Out
- **GET** `/test` - First time (MISS), then subsequent (HIT).
- **DELETE** `/test` - Clear the cache.

## � How it Works

The system follows a simple **"Check-then-Run"** pattern (Cache-Aside):

1.  **Check Cache**: Look for data in Redis using a unique key.
2.  **Hit**: Use it immediately—skipping the "real work". 🚀
3.  **Miss**: Run the expensive code (DB call, calc, etc.), save to Redis, and return result.
4.  **Auto-Expiry**: Data is automatically removed after a set time (TTL) to stay fresh.


