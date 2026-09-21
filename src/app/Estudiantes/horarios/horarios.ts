import { Component } from '@angular/core';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';
import { ChangeDetectorRef, inject } from '@angular/core';
import { SeccionesDisponibles } from '../../Services/Estudiantes/secciones-disponibles';

@Component({
  selector: 'app-horarios',
  imports: [],
  templateUrl: './horarios.html',
  styleUrl: './horarios.scss',
})
export class Horarios {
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
        this.cargando = false;
        this.cdRef.detectChanges();
      },
      error: () => {
        this.secciones = [];
        this.cargando = false;
        this.error = 'No se pudieron cargar las secciones.';
        this.cdRef.detectChanges();
      },
    });
  }

}
