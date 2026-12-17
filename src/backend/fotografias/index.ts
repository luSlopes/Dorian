export { fotografiaController } from './fotografia.controller';
export {
  fotografiaRepository,
  PrismaFotografiaRepository,
  type FotografiaRepository,
} from './fotografia.repository';
export { fotografiaService, FotografiaService } from './fotografia.service';
export {
  createFotografiaSchema,
  fotografiaSchema,
  updateFotografiaSchema,
} from './fotografia.types';
export type {
  CreateFotografiaInput,
  Fotografia,
  Kit,
  UpdateFotografiaInput,
} from './fotografia.types';
