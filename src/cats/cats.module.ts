/* Este archivo no participa directamente en el flujo de una petición,
pero es clave porque registra todos los elementos anteriores en el sistema de NestJS (inyección de dependencias). 
Nest no "ve" tu controlador o servicio si no están registrados en el módulo. */

import { Module } from '@nestjs/common';
import { CatsService } from './cats.service';
import { CatsController } from './cats.controller';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}
