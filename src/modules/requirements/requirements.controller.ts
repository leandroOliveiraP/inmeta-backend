import { Controller, Post, Body, Param, Delete } from '@nestjs/common';
import { RequirementsService } from './requirements.service';

@Controller('employees/:id/requirements')
export class RequirementsController {
  constructor(private readonly service: RequirementsService) {}

  @Post()
  add(@Param('id') id: string, @Body() body: { documentTypeIds: number[] }) {
    return this.service.addRequirements(+id, body.documentTypeIds || []);
  }

  @Delete()
  remove(@Param('id') id: string, @Body() body: { documentTypeIds: number[] }) {
    return this.service.removeRequirements(+id, body.documentTypeIds || []);
  }
}
