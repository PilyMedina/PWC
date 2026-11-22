export interface CalificacionesItem {
  idInscripcion: number;
  idEstudiante: number | string;
  idDepartamento: number;
  matricula: string;
  nombre: string;
  apellido: string;
  primeraCalificacion: number | null;
  segundaCalificacion: number | null;
  materia?: string;
  nombreMateria?: string;
  calificacionTotal?: number | null;
}

export interface GuardarCalificacionItem {
  idInscripcion: number;
  primeraCalificacion: number | null;
  segundaCalificacion: number | null;
}
