import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { DocumentsService } from './documents.service';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly service: DocumentsService) {}

  @Post()
  create(@Body() body: { employeeId: number, documentTypeId: number, name: string }) {
    return this.service.sendDocument(body);
  }

  @Get('pending')
  pending(@Query() query: any) {
    return this.service.pending(query);
  }
}
