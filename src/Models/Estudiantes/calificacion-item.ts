export interface CalificacionItem {

    idCalificacion: number;
    estudiante: string;
    materia: string;
    seccion: string;
    primerCalificacion: number | null;
    segundaCalificacion: number | null;
    calificacionTotal: number | null;
    
}
