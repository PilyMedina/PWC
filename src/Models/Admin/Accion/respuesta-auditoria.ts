import { AccionAuditoria } from './accion-auditoria';

export interface RespuestaAuditoria {
  pagina: number;
  tamanoPagina: number;
  total: number;
  registros: AccionAuditoria[];
}
