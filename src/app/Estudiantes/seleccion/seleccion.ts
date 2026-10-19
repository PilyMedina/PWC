import { Component } from '@angular/core';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { SeleccionItem } from '../../../Models/Estudiantes/seleccion-item';
import { ChangeDetectorRef, inject } from '@angular/core';
import { SeccionesDisponibles } from '../../Services/Estudiantes/secciones-disponibles';
import { SeleccionMaterias } from '../../Services/Estudiantes/seleccion-materias';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';
@Component({
  selector: 'app-seleccion',
  imports: [],
  templateUrl: './seleccion.html',
  styleUrl: './seleccion.scss',
})
export class Seleccion {

  private seccionService = inject(SeccionesDisponibles);
  private cdRef = inject(ChangeDetectorRef);

  

  secciones: SeccionItem[] = [];
  cargando = false;
  error = '';
  modal: 'success' | 'duplicate' | 'error' | 'deleted' | 'delete-error' | null = null;
  procesandoEliminacion = false;

  ngOnInit(): void {
    this.cargarSecciones();
  }

  cargarSecciones(): void {
    this.cargando = true;
    this.error = '';

    this.seccionService.obtenerSeccionesDisponibles().subscribe({
      next: (secciones) => {
        this.secciones = secciones;
            console.log('Secciones:', this.secciones);

        this.cargando = false;
        this.cdRef.detectChanges();
      },
//       next: (secciones) => {
//   console.log('RESPUESTA DEL BACKEND:', secciones);
//   console.log('PRIMERA SECCIÓN:', secciones[0]);

//   this.secciones = secciones;

//   this.cargando = false;
//   this.cdRef.detectChanges();
// },
      error: () => {
        this.secciones = [];
        this.cargando = false;
        this.error = 'No se pudieron cargar las secciones.';
        this.cdRef.detectChanges();
      },
    });
  }
  constructor(
    private seleccionMateria: SeleccionMaterias
    ) {}

  
 seleccionarMateria(idSeccion: number): void {

console.log('ID DE SECCIÓN:', idSeccion);

const item: SeleccionItem = {
idSeccion
};

console.log('BODY DEL POST:', item);

this.seleccionMateria.seleccionarMateria(item).subscribe({
next: (respuesta) => {
console.log('Materia seleccionada correctamente:', respuesta);
this.modal = 'success';
this.cdRef.detectChanges();
},
error: (error) => {
console.error('Error al seleccionar la materia:', error);
const mensaje = this.obtenerMensajeError(error).toLowerCase();
this.modal = mensaje.includes('Esta materia ya esta seleccionada')
  ? 'duplicate'
  : 'error';
  this.cdRef.detectChanges();
}
});

}

eliminarMateria(idSeccion: number): void {
  this.procesandoEliminacion = true;
  this.seleccionMateria.EliminarMateria(idSeccion).subscribe({
    next: () => {
      this.procesandoEliminacion = false;
      this.modal = 'deleted';
      this.cdRef.detectChanges();
    },
    error: (error) => {
      console.error('Error al eliminar la materia:', error);
      this.procesandoEliminacion = false;
      this.modal = 'delete-error';
      this.cdRef.detectChanges();
    },
  });
}

cerrarModal(): void {
  if (!this.procesandoEliminacion) {
    this.modal = null;
  }
}

private obtenerMensajeError(error: any): string {
  if (typeof error?.error === 'string') {
    return error.error;
  }

  return error?.error?.message ?? error?.message ?? '';
}
}




