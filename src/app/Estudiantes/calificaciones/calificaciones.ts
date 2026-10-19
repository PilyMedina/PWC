import { Component } from '@angular/core';
import{CalificacionesService} from '../../Services/Estudiantes/calificaciones-service';
import { ChangeDetectorRef, inject } from '@angular/core';
import {CalificacionItem} from '../../../Models/Estudiantes/calificacion-item';
@Component({
  selector: 'app-calificaciones',
  imports: [],
  templateUrl: './calificaciones.html',
  styleUrl: './calificaciones.scss',
})
export class Calificaciones {
  private calificacionesService = inject(CalificacionesService);
  private cdRef = inject(ChangeDetectorRef);
  

  calificacion: CalificacionItem[] = [];
  cargando = false;
  error = '';

  ngOnInit(): void {
    this.CalificacionesEstudiantes();
  }

  CalificacionesEstudiantes(): void{
     this.cargando = true;
    this.error = '';

    this.calificacionesService.ObtenerCalificaciones().subscribe({
      next: (calificacion) => {
        this.calificacion = calificacion;
            console.log('Calificaciones:', this.calificacion);

        this.cargando = false;
        this.cdRef.detectChanges();
      },
       error: () => {
        this.calificacion = [];
        this.cargando = false;
        this.error = 'No se pudiron cargar las calificaciones.';
        this.cdRef.detectChanges();
      },
    });
  }
}
