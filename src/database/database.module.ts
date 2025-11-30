import { Module, Global } from '@nestjs/common';
import { InMemoryDbService } from './database.service';

@Global()
@Module({
  providers: [InMemoryDbService],
  exports: [InMemoryDbService],
})
export class DatabaseModule {}
