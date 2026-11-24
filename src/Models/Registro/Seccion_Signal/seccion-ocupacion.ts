export interface SeccionOcupacion {
  idSeccion: number;
  nombreSeccion: string;
  idOferta: number;
  cupoMaximo: number;
  cantidadInscritos: number;
  cuposDisponibles: number;
  estaCompleta: boolean;
}
