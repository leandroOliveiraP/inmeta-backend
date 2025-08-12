import { Controller, Post, Body, Get } from '@nestjs/common';
import { DocumentTypesService } from './document-types.service';

@Controller('document-types')
export class DocumentTypesController {
  constructor(private readonly service: DocumentTypesService) {}

  @Post()
  create(@Body() body: { name: string }) {
    return this.service.create(body.name);
  }

  @Get()
  list() {
    return this.service.list();
  }
}
