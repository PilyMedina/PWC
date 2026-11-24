export interface ConsultaAuditoria {
     fechaDesde?: string | null;
  fechaHasta?: string | null;
  idUsuario?: number | null;
  accion?: string | null;
  entidad?: string | null;
  exito?: boolean | null;
  pagina: number;
  tamanoPagina: number;
}
