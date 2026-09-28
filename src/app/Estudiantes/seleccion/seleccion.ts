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

  //   seleccionarMateria(idSeccion: number): void {

  //   const item: SeleccionItem = {
  //     idSeccion
  //   };

  //   this.seleccionMateria.seleccionarMateria(item).subscribe({
  //     next: (respuesta) => {
  //       console.log('Materia seleccionada correctamente:', respuesta);
  //     },
  //     error: (error) => {
  //       console.error('Error al seleccionar la materia:', error);
  //     }
  //   });
  // }
 seleccionarMateria(idSeccion: number): void {

console.log('ID DE SECCIÓN:', idSeccion);

const item: SeleccionItem = {
idSeccion
};

console.log('BODY DEL POST:', item);

this.seleccionMateria.seleccionarMateria(item).subscribe({
next: (respuesta) => {
console.log('Materia seleccionada correctamente:', respuesta);
},
error: (error) => {
console.error('Error al seleccionar la materia:', error);
}
});

}
}




