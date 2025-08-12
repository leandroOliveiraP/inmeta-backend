import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import * as pkg from '../package.json';
import * as os from 'os';

@Controller()
export class AppController {
  constructor(private prisma: PrismaService) {}

  @Get('health')
  async checkHealth() {
    const start = Date.now();
    let dbStatus = 'OK';

    try {
      await this.prisma.$queryRaw`SELECT 1`;
    } catch (e) {
      dbStatus = 'ERROR';
    }

    const memoryUsage = process.memoryUsage();
    const formatMB = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

    return {
      status: 'API OK',
      database: dbStatus,
      version: (pkg as any).version,
      uptime: `${Math.floor(process.uptime())}s`,
      responseTime: `${Date.now() - start}ms`,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
      host: os.hostname(),
      memory: {
        rss: formatMB(memoryUsage.rss), // memória residente
        heapTotal: formatMB(memoryUsage.heapTotal),
        heapUsed: formatMB(memoryUsage.heapUsed),
        external: formatMB(memoryUsage.external),
      },
    };
  }
}
