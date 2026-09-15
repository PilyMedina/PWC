import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';

interface EstudianteCalificacion {
  idEstudiante: number | string;
  matricula: string;
  nombre: string;
  apellido: string;
  primeraCalificacion: number | null;
  segundaCalificacion: number | null;
}

@Component({
  selector: 'app-calificaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calificaciones.html',
  styleUrl: './calificaciones.scss',
})
export class Calificaciones implements OnInit {
  private seccionService = inject(SeccionService);
  private cdRef = inject(ChangeDetectorRef);

  secciones: SeccionItem[] = [];
  estudiantes: EstudianteCalificacion[] = [];
  seccionSeleccionada: number | string | null = null;
  cargandoSecciones = false;
  cargandoEstudiantes = false;
  guardando = false;
  error = '';
  modalVisible = false;
  modalTipo: 'error' | 'success' = 'error';
  modalMensaje = '';

  ngOnInit(): void {
    this.cargarSecciones();
  }

  cargarSecciones(): void {
    this.cargandoSecciones = true;
    this.error = '';

    this.seccionService.obtenerMisSecciones().subscribe({
      next: (secciones) => {
        this.secciones = secciones;
        this.cargandoSecciones = false;
        this.cdRef.detectChanges();
      },
      error: () => {
        this.secciones = [];
        this.cargandoSecciones = false;
        this.error = 'No se pudieron cargar las secciones.';
        this.cdRef.detectChanges();
      },
    });
  }

  cambiarSeccion(): void {
    this.estudiantes = [];
    this.error = '';

    if (!this.seccionSeleccionada) {
      return;
    }

    this.cargandoEstudiantes = false;
  }

  obtenerTotal(estudiante: EstudianteCalificacion): number | null {
    if (estudiante.primeraCalificacion === null || estudiante.segundaCalificacion === null) {
      return null;
    }

    return estudiante.primeraCalificacion + estudiante.segundaCalificacion;
  }

  guardarCalificaciones(): void {
    if (!this.seccionSeleccionada) {
      this.mostrarModal('error', 'Selecciona una sección antes de guardar las calificaciones.');
      return;
    }

    if (!this.estudiantes.length) {
      this.mostrarModal('error', 'No hay estudiantes disponibles para registrar calificaciones.');
      return;
    }

    if (this.estudiantes.some((estudiante) => this.obtenerTotal(estudiante) === null)) {
      this.mostrarModal('error', 'Completa la primera y segunda calificación de cada estudiante.');
      return;
    }

    this.guardando = true;
    this.mostrarModal('success', 'Las calificaciones están listas para enviarse cuando exista el servicio de guardado.');
    this.guardando = false;
    this.cdRef.detectChanges();
  }

  cerrarModal(): void {
    this.modalVisible = false;
    this.modalMensaje = '';
  }

  private mostrarModal(tipo: 'error' | 'success', mensaje: string): void {
    this.modalTipo = tipo;
    this.modalMensaje = mensaje;
    this.modalVisible = true;
  }

}
