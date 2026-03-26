import { Controller, Get, Delete } from '@nestjs/common';
import { CacheService } from './cache/cache.service';

@Controller()
export class AppController {
  constructor(private readonly cache: CacheService) { }

  @Get('test')
  async testCache() {
    return this.cache.getOrSet(
      'test_key',
      async () => {
        console.log('Fetching from source...');
        return { message: 'Hello from DB' };
      },
      30, // TTL in seconds
    );
  }

  @Delete('test')
  async invalidateTestCache() {
    await this.cache.invalidate('test_key');
    return { message: 'Cache invalidated' };
  }
}