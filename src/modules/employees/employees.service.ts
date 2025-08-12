import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateEmployeeDto) {
    try {
      return await this.prisma.employee.create({ data: dto });
    } catch (err) {
      throw new BadRequestException('Error creating employee. CPF might be duplicated.');
    }
  }

  async findOne(id: number) {
    const employee = await this.prisma.employee.findUnique({ where: { id } });
    if (!employee) throw new NotFoundException('Employee not found');
    return employee;
  }

  async update(id: number, dto: UpdateEmployeeDto) {
    await this.findOne(id);
    try {
      return await this.prisma.employee.update({ where: { id }, data: dto });
    } catch (err) {
      throw new BadRequestException('Error updating employee. Possible duplicate CPF.');
    }
  }

  async status(id: number) {
    await this.findOne(id);
    // fetch requirements (document types required)
    const requirements = await this.prisma.employeeDocumentRequirement.findMany({
      where: { employeeId: id },
      include: { documentType: true },
    });

    const documents = await this.prisma.document.findMany({
      where: { employeeId: id },
      include: { documentType: true },
    });

    const sent = documents.map(d => ({
      documentId: d.id,
      name: d.name,
      documentTypeId: d.documentTypeId,
      documentTypeName: d.documentType.name,
      uploadedAt: d.uploadedAt,
    }));

    const pending = requirements
      .filter(r => !documents.some(d => d.documentTypeId === r.documentTypeId))
      .map(r => ({
        documentTypeId: r.documentTypeId,
        documentTypeName: r.documentType.name,
      }));

    return { employeeId: id, sent, pending };
  }
}
