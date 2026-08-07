export interface AulaItem {
  id: number;
  nombre: string;
  capacidad: number;
  estado: 'Disponible' | 'No disponible';
}