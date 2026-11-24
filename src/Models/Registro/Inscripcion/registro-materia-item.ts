export interface RegistroMateriaItem {
   idSeccion: number;
  idInscripcion: number | null;

  idMateria: number;
  nombreMateria: string;
  nombreSeccion: string;

  cupoMaximo: number;
  inscritos: number;
  disponibles: number;

  inscrita: boolean;
}
