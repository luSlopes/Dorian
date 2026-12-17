import { BaseCrudService } from '../shared/crud';
import {
  responsavelRepository,
  type ResponsavelRepository,
} from './responsavel.repository';
import type {
  CreateResponsavelInput,
  Responsavel,
  UpdateResponsavelInput,
} from './responsavel.types';

export class ResponsavelService extends BaseCrudService<
  Responsavel,
  CreateResponsavelInput,
  UpdateResponsavelInput
> {
  constructor(repository: ResponsavelRepository = responsavelRepository) {
    super(repository);
  }
}

export const responsavelService = new ResponsavelService();
