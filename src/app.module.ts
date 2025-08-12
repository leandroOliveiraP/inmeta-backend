import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma.service';
import { EmployeesModule } from './modules/employees/employees.module';
import { DocumentTypesModule } from './modules/document-types/document-types.module';
import { RequirementsModule } from './modules/requirements/requirements.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { AppController } from './app.controller'; // ← novo

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    EmployeesModule,
    DocumentTypesModule,
    RequirementsModule,
    DocumentsModule,
  ],
  controllers: [AppController], // ← novo
  providers: [PrismaService],
})
export class AppModule {}
