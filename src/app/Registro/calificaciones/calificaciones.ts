import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface PeriodoAcademico {
  id: number | string;
  nombre: string;
}

interface OfertaAcademica {
  id: number | string;
  nombre: string;
  periodoId: number | string;
}

interface SeccionAcademica {
  id: number | string;
  nombre: string;
  materia: string;
  maestro: string;
  ofertaId: number | string;
}

interface EstudianteCalificacion {
  id: number | string;
  nombre: string;
  apellido: string;
  calificacion: number | string;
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
  seccionesAcademicas: SeccionAcademica[] = [];
  estudiantes: EstudianteCalificacion[] = [];

  periodoSeleccionado = '';
  ofertaSeleccionada = '';
  seccionSeleccionada = '';

  confirmacionVisible = false;
  estudiantePendiente?: EstudianteCalificacion;

  ngOnInit(): void {
    this.cargarPeriodosAcademicos();
  }

  get periodoActual(): string {
    const periodo = this.periodosAcademicos.find((item) => String(item.id) === String(this.periodoSeleccionado));
    return periodo?.nombre ?? 'Seleccione un periodo académico';
  }

  get ofertaActual(): string {
    const oferta = this.ofertasAcademicas.find((item) => String(item.id) === String(this.ofertaSeleccionada));
    return oferta?.nombre ?? 'Seleccione una oferta académica';
  }

  get seccionActual(): string {
    const seccion = this.seccionesAcademicas.find((item) => String(item.id) === String(this.seccionSeleccionada));
    return seccion?.nombre ?? 'Seleccione una sección';
  }

  get materiaActual(): string {
    const seccion = this.seccionesAcademicas.find((item) => String(item.id) === String(this.seccionSeleccionada));
    return seccion?.materia ?? 'Materia';
  }

  get maestroActual(): string {
    const seccion = this.seccionesAcademicas.find((item) => String(item.id) === String(this.seccionSeleccionada));
    return seccion?.maestro ?? 'Maestro';
  }

  cargarPeriodosAcademicos(): void {
    // TODO: consumir API para obtener los periodos académicos.
    this.periodosAcademicos = [];
  }

  cambiarPeriodo(): void {
    this.ofertaSeleccionada = '';
    this.seccionSeleccionada = '';
    this.ofertasAcademicas = [];
    this.seccionesAcademicas = [];
    this.estudiantes = [];

    if (!this.periodoSeleccionado) {
      return;
    }

    // TODO: consumir API para obtener ofertas según el periodo seleccionado.
    this.ofertasAcademicas = [];
  }

  cambiarOferta(): void {
    this.seccionSeleccionada = '';
    this.seccionesAcademicas = [];
    this.estudiantes = [];

    if (!this.ofertaSeleccionada) {
      return;
    }

    // TODO: consumir API para obtener secciones según la oferta académica.
    this.seccionesAcademicas = [];
  }

  cambiarSeccion(): void {
    this.estudiantes = [];

    if (!this.seccionSeleccionada) {
      return;
    }

    // TODO: consumir API para obtener estudiantes y calificaciones de la sección seleccionada.
    this.estudiantes = [];
  }

  abrirConfirmacion(estudiante: EstudianteCalificacion): void {
    this.estudiantePendiente = estudiante;
    this.confirmacionVisible = true;
  }

  confirmarCambio(aceptar: boolean): void {
    if (!aceptar) {
      this.confirmacionVisible = false;
      this.estudiantePendiente = undefined;
      return;
    }

    // TODO: consumir API para guardar la calificación actualizada del estudiante.
    console.log('Actualizar calificación del estudiante:', this.estudiantePendiente);
    this.confirmacionVisible = false;
    this.estudiantePendiente = undefined;
  }

  actualizarCalificaciones(): void {
    if (!this.estudiantes.length) {
      return;
    }

    const primero = this.estudiantes[0];
    this.abrirConfirmacion(primero);
  }
}
