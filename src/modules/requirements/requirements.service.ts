import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class RequirementsService {
  constructor(private prisma: PrismaService) {}

  async addRequirements(employeeId: number, documentTypeIds: number[]) {
    const employee = await this.prisma.employee.findUnique({ where: { id: employeeId } });
    if (!employee) throw new NotFoundException('Employee not found');

    // ensure document types exist
    const types = await this.prisma.documentType.findMany({ where: { id: { in: documentTypeIds } } });
    const foundIds = types.map(t => t.id);
    const missing = documentTypeIds.filter(id => !foundIds.includes(id));
    if (missing.length) throw new BadRequestException('Some document types not found: ' + missing.join(','));

    // create requirements in a transaction, ignore duplicates due to unique constraint
    const ops = documentTypeIds.map(dtId => this.prisma.employeeDocumentRequirement.upsert({
      where: { employeeId_documentTypeId: { employeeId, documentTypeId: dtId } },
      update: { required: true },
      create: { employeeId, documentTypeId: dtId, required: true },
    }));

    return this.prisma.$transaction(ops);
  }

  async removeRequirements(employeeId: number, documentTypeIds: number[]) {
    const employee = await this.prisma.employee.findUnique({ where: { id: employeeId } });
    if (!employee) throw new NotFoundException('Employee not found');

    // delete many
    return this.prisma.employeeDocumentRequirement.deleteMany({
      where: { employeeId, documentTypeId: { in: documentTypeIds } },
    });
  }
}
