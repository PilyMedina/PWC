import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';

interface PeriodoAcademico {
  id: number | string;
  nombre: string;
}

interface OfertaAcademica {
  id: number | string;
  nombre: string;
  periodoId: number | string;
}

@Component({
  selector: 'app-calificaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calificaciones.html',
  styleUrl: './calificaciones.scss',
})
export class Calificaciones {
  periodosAcademicos: PeriodoAcademico[] = [];
  ofertasAcademicas: OfertaAcademica[] = [];
  secciones: SeccionItem[] = [];

  periodoSeleccionado = '';
  ofertaSeleccionada = '';
  seccionSeleccionada = '';
  confirmacionVisible = false;

  constructor(private seccionService: SeccionService) {}

  ngOnInit(): void {
    this.cargarPeriodosAcademicos();
    this.cargarSecciones();
  }

  get ofertaActual(): string {
    const oferta = this.ofertasAcademicas.find(
      (item) => String(item.id) === String(this.ofertaSeleccionada),
    );
    return oferta?.nombre ?? 'Seleccione una oferta académica';
  }

  get seccionActual(): string {
    const seccion = this.secciones.find(
      (item) => String(item.idSeccion) === String(this.seccionSeleccionada),
    );
    return seccion?.nombre ?? 'Seleccione una sección';
  }

  get maestroActual(): string {
    const seccion = this.secciones.find(
      (item) => String(item.idSeccion) === String(this.seccionSeleccionada),
    );
    return seccion?.maestro ?? 'Maestro por definir';
  }

  cargarPeriodosAcademicos(): void {
    this.periodosAcademicos = [];
  }

  cambiarPeriodo(): void {
    this.ofertaSeleccionada = '';
    this.seccionSeleccionada = '';
    this.ofertasAcademicas = [];
    this.secciones = [];

    if (!this.periodoSeleccionado) {
      return;
    }

    this.ofertasAcademicas = [];
  }

  cambiarOferta(): void {
    this.seccionSeleccionada = '';
    this.secciones = [];

    if (!this.ofertaSeleccionada) {
      return;
    }

    this.secciones = [];
  }

  cargarSecciones(): void {
    this.seccionService.obtenerSeccion().subscribe({
      next: (respuesta) => {
        this.secciones = respuesta;
      },
      error: (error) => {
        console.error('Error al obtener las secciones:', error);
        this.secciones = [];
      },
    });
  }
}
