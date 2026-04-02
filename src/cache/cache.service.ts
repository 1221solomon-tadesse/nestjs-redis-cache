import { Injectable } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class CacheService {
  constructor(private readonly redis: RedisService) { }

  async getOrSet<T>(key: string, callback: () => Promise<T>, ttl = 60): Promise<T> {
    const cached = await this.redis.get(key);

    if (cached) {
      console.log('Cache HIT ✅');
      return JSON.parse(cached);
    }

    console.log('Cache MISS ❌');
    const data = await callback();
    await this.redis.set(key, JSON.stringify(data), ttl);
    return data;
  }

  async invalidate(key: string) {
    await this.redis.del(key);
  }
}