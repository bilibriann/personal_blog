import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArticulosModule } from './articulos/articulos.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [ArticulosModule, AdminModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
