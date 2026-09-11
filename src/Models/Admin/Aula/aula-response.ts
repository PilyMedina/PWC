import { AulaItem } from './aula-item';

export interface AulaResponse {
  success: boolean;
  data: AulaItem[];
}