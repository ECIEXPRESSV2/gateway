import { Module } from '@nestjs/common';
import { AcmeController } from './acme.controller';

@Module({
  controllers: [AcmeController],
})
export class AcmeModule {}
