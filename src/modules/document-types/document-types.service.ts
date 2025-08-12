import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class DocumentTypesService {
  constructor(private prisma: PrismaService) {}

  async create(name: string) {
    try {
      return await this.prisma.documentType.create({ data: { name } });
    } catch (err) {
      throw new BadRequestException('Document type already exists or invalid data');
    }
  }

  async list() {
    return this.prisma.documentType.findMany();
  }
}
