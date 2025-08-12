import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { getPagination } from '../../common/pagination';

@Injectable()
export class DocumentsService {
  constructor(private prisma: PrismaService) {}

  async sendDocument(body: { employeeId: number, documentTypeId: number, name: string }) {
    const { employeeId, documentTypeId, name } = body;
    // validate employee exists
    const employee = await this.prisma.employee.findUnique({ where: { id: employeeId } });
    if (!employee) throw new NotFoundException('Employee not found');

    // validate documentType exists
    const docType = await this.prisma.documentType.findUnique({ where: { id: documentTypeId } });
    if (!docType) throw new NotFoundException('Document type not found');

    // validate requirement exists
    const requirement = await this.prisma.employeeDocumentRequirement.findUnique({
      where: { employeeId_documentTypeId: { employeeId, documentTypeId } },
    });
    if (!requirement) throw new BadRequestException('This document type is not required for the employee');

    // check if already sent (we consider any document record as sent)
    const existing = await this.prisma.document.findFirst({
      where: { employeeId, documentTypeId },
    });
    if (existing) {
      throw new BadRequestException('Document for this type already sent for this employee');
    }

    // create document
    return this.prisma.document.create({
      data: {
        name,
        status: 'SENT',
        employeeId,
        documentTypeId,
      },
    });
  }

  async pending(query: any) {
    const { page, limit, skip } = getPagination(query);
    const whereEmployee = query.employeeId ? Number(query.employeeId) : null;
    const whereDocType = query.documentTypeId ? Number(query.documentTypeId) : null;

    // fetch requirements joined with employees and document types
    // then filter out those that already have a document
    const requirements = await this.prisma.employeeDocumentRequirement.findMany({
      where: {
        AND: [
          whereEmployee ? { employeeId: whereEmployee } : {},
          whereDocType ? { documentTypeId: whereDocType } : {},
        ],
      },
      include: { employee: true, documentType: true },
    });

    // fetch documents for involved employees/docTypes
    const employeeIds = [...new Set(requirements.map(r => r.employeeId))];
    const documentTypeIds = [...new Set(requirements.map(r => r.documentTypeId))];

    const documents = await this.prisma.document.findMany({
      where: {
        employeeId: { in: employeeIds.length ? employeeIds : undefined },
        documentTypeId: { in: documentTypeIds.length ? documentTypeIds : undefined },
      },
    });

    const pendingAll = requirements
      .filter(r => !documents.some(d => d.employeeId === r.employeeId && d.documentTypeId === r.documentTypeId))
      .map(r => ({
        requirementId: r.id,
        employeeId: r.employeeId,
        employeeName: r.employee.name,
        documentTypeId: r.documentTypeId,
        documentTypeName: r.documentType.name,
      }));

    const total = pendingAll.length;
    const paged = pendingAll.slice(skip, skip + limit);

    return {
      data: paged,
      total,
      page,
      limit,
    };
  }
}
