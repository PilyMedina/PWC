import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';
import { EstudiantesSecciones } from '../../Services/Maestro/estudiantes-secciones';

interface EstadoAsistencia {
  id: number | string;
  nombre: string;
}

interface EstudianteAsistencia {
  idEstudiante: number | string;
  matricula: string;
  nombre: string;
  apellido: string;
  estadoId: number | string | null;
}

@Component({
  selector: 'app-asistencia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistencia.html',
  styleUrl: './asistencia.scss',
})
export class Asistencia implements OnInit {
  private seccionService = inject(SeccionService);
  private estudiantesSeccionesService = inject(EstudiantesSecciones);
  private cdRef = inject(ChangeDetectorRef);

  secciones: SeccionItem[] = [];
  estudiantes: EstudianteAsistencia[] = [];
  estadosAsistencia: EstadoAsistencia[] = [];

  seccionSeleccionada: number | string | null = null;
  fecha = this.obtenerFechaActual();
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
      this.cargandoEstudiantes = false;
      return;
    }

    this.cargandoEstudiantes = true;
    this.estudiantesSeccionesService
      .ObtenerEstudiantesSeccion(Number(this.seccionSeleccionada))
      .subscribe({
        next: (estudiantes) => {
          this.estudiantes = estudiantes.map((estudiante) => ({
            idEstudiante: estudiante.idEstudiante,
            matricula: estudiante.matricula,
            nombre: estudiante.nombre,
            apellido: estudiante.apellido,
            estadoId: null,
          }));
          this.cargandoEstudiantes = false;
          this.cdRef.detectChanges();
        },
        error: () => {
          this.estudiantes = [];
          this.cargandoEstudiantes = false;
          this.error = 'No se pudieron cargar los estudiantes.';
          this.cdRef.detectChanges();
        },
      });
  }

  guardarAsistencia(): void {
    if (!this.seccionSeleccionada) {
      this.mostrarModal('error', 'Selecciona una sección antes de guardar la asistencia.');
      return;
    }

    if (!this.fecha) {
      this.mostrarModal('error', 'Selecciona una fecha para guardar la asistencia.');
      return;
    }

    if (!this.estudiantes.length) {
      this.mostrarModal('error', 'No hay estudiantes disponibles para registrar la asistencia.');
      return;
    }

    if (this.estudiantes.some((estudiante) => estudiante.estadoId === null)) {
      this.mostrarModal('error', 'Selecciona un estado para cada estudiante.');
      return;
    }

    this.guardando = true;
    this.mostrarModal('success', 'La asistencia está lista para enviarse cuando exista el servicio de guardado.');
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

  private obtenerFechaActual(): string {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return `${hoy.getFullYear()}-${mes}-${dia}`;
  }

}
