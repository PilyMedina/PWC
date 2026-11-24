export interface AccionAuditoria {
    id: number;
  idUsuario: number | null;
  rolUsuario: string | null;
  accion: string;
  modulo: string;
  fechaHora: string;
  descripcion: string;
  entidad: string | null;
  idRegistro: number | null;
  exito: boolean;
  ip: string | null;
}
