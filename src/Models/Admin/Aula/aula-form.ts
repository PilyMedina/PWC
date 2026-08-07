export interface AulaForm {
  id?: number;
  nombre: string;
  capacidad: number;
  estado: 'Disponible' | 'No disponible';
}