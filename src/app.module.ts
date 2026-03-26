import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { RedisModule } from './redis/redis.module';
import { CacheService } from './cache/cache.service';

@Module({
  imports: [RedisModule],
  controllers: [AppController],
  providers: [CacheService],
})
export class AppModule {}