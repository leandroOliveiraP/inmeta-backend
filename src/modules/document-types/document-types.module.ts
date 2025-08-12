import { Module } from '@nestjs/common';
import { DocumentTypesController } from './document-types.controller';
import { DocumentTypesService } from './document-types.service';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [DocumentTypesController],
  providers: [DocumentTypesService, PrismaService],
})
export class DocumentTypesModule {}
