export interface CalificacionesItem {
  idInscripcion: number;
  idEstudiante: number | string;
  matricula: string;
  nombre: string;
  apellido: string;
  primeraCalificacion: number | null;
  segundaCalificacion: number | null;
}

export interface GuardarCalificacionItem {
  idInscripcion: number;
  primeraCalificacion: number | null;
  segundaCalificacion: number | null;
}
