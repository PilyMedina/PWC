import { RegistroMateriaItem } from './registro-materia-item';
export interface RegistroEstudianteMaterias {
    idEstudiante: number;
  matricula: string;
  departamento: string;
  materias: RegistroMateriaItem[];
}
