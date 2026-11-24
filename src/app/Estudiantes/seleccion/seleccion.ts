
import { Component, ChangeDetectorRef, inject, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { SeccionesDisponibles } from '../../Services/Estudiantes/secciones-disponibles';
import { SeleccionMaterias } from '../../Services/Estudiantes/seleccion-materias';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';
import { SeleccionItem } from '../../../Models/Estudiantes/seleccion-item';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';

@Component({
  selector: 'app-seleccion',
  imports: [],
  templateUrl: './seleccion.html',
  styleUrl: './seleccion.scss',
})
export class Seleccion implements OnInit {
  private seccionService = inject(SeccionesDisponibles);
  private seleccionMateria = inject(SeleccionMaterias);
  private ofertaAcademicaService = inject(OfertaAcademicaService);
  private cdRef = inject(ChangeDetectorRef);

  secciones: SeccionItem[] = [];
  materiasSeleccionadas: SeleccionItem[] = [];

  cargandoOferta = true;
  ofertaActiva = false;
  errorOferta = '';
  cargando = false;
  error = '';
  procesandoEliminacion = false;
  mensajeErrorModal = '';

  modal:
    | 'success'
    | 'duplicate'
    | 'error'
    | 'deleted'
    | 'delete-error'
    | null = null;

  ngOnInit(): void {
    this.cargarOfertaActiva();
  }

  cargarOfertaActiva(): void {
    this.ofertaAcademicaService.obtenerOfertaActiva().subscribe({
      next: (oferta) => {
        this.ofertaActiva = Boolean(oferta?.activa);
        this.cargandoOferta = false;
        if (this.ofertaActiva) {
          this.cargarSecciones();
          this.cargarMateriasSeleccionadas();
        }
        this.cdRef.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.cargandoOferta = false;
        if (error.status === 404) {
          this.ofertaActiva = false;
        } else {
          console.error('Error al obtener la oferta académica activa:', error);
          this.errorOferta = 'No se pudo consultar si la oferta está activa.';
        }
        this.cdRef.detectChanges();
      },
    });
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

  cargarMateriasSeleccionadas(): void {
    this.seleccionMateria.obtenerMateriasSeleccionadas().subscribe({
      next: (materias) => {
        this.materiasSeleccionadas = materias;
        this.cdRef.detectChanges();
      },
      error: () => {
        this.materiasSeleccionadas = [];
        this.cdRef.detectChanges();
      },
    });
  }

  seleccionarMateria(idSeccion: number): void {
    this.mensajeErrorModal = '';
    this.seleccionMateria.seleccionarMateria(idSeccion).subscribe({
      next: () => {
        this.modal = 'success';
        this.cargarSecciones();
        this.cargarMateriasSeleccionadas();
        this.cdRef.detectChanges();
      },
      // error: (error) => {
      //   const mensaje = this.obtenerMensajeError(error)
      //     .toLowerCase()
      //     .normalize('NFD')
      //     .replace(/[\u0300-\u036f]/g, '');

      //   this.modal =
      //     error.status === 409 &&
      //     (
      //       mensaje.includes('esta materia esta seleccionada') ||
      //       mensaje.includes('ya esta inscrito en esta seccion')
      //     )
      //       ? 'duplicate'
      //       : 'error';

      //   this.cdRef.detectChanges();
      // },
      error: (error: unknown) => {
        console.error('Error al inscribirse:', error);
        const mensaje = this.obtenerMensajeError(error);

        if (this.esMateriaEnOtraSeccion(mensaje)) {
          this.mensajeErrorModal =
            'El estudiante ya tiene inscrita esta materia en otra sección.';
          this.modal = 'duplicate';
        } else if (this.esMateriaDuplicada(mensaje)) {
          this.mensajeErrorModal = mensaje || 'Esta materia ya está seleccionada.';
          this.modal = 'duplicate';
        } else {
          this.mensajeErrorModal = mensaje || 'No se pudo realizar la inscripción.';
          this.modal = 'error';
        }

        this.cdRef.detectChanges();
      },
    });
  }

  eliminarMateria(inscripcionId: number): void {
    if (this.procesandoEliminacion) {
      return;
    }

    this.procesandoEliminacion = true;

    this.seleccionMateria.EliminarMateria(inscripcionId).subscribe({
      next: () => {
        this.procesandoEliminacion = false;
        this.modal = 'deleted';
        this.cargarSecciones();
        this.cargarMateriasSeleccionadas();
        this.cdRef.detectChanges();
      },
      error: () => {
        this.procesandoEliminacion = false;
        this.mensajeErrorModal = 'No se pudo quitar la materia de tu selección.';
        this.modal = 'delete-error';
        this.cdRef.detectChanges();
      },
    });
  }
  // Añade esta propiedad en tu clase del componente
mostrarSeleccionModal: boolean = false;
  cerrarModal(): void {
    if (!this.procesandoEliminacion) {
      this.modal = null;
      this.mensajeErrorModal = '';
    }
  }

  private obtenerMensajeError(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
      return '';
    }

    if (typeof error.error === 'string') {
      return error.error;
    }

    if (typeof error.error === 'object' && error.error !== null) {
      const payload = error.error as Record<string, unknown>;
      const mensaje = payload['mensaje'] ?? payload['message'] ?? payload['title'] ?? payload['detail'];
      if (typeof mensaje === 'string') {
        return mensaje;
      }
    }

    return error.message;
  }

  private esMateriaEnOtraSeccion(mensaje: string): boolean {
    return this.normalizarMensaje(mensaje).includes(
      'ya tiene inscrita esta materia en otra seccion',
    );
  }

  private esMateriaDuplicada(mensaje: string): boolean {
    const texto = this.normalizarMensaje(mensaje);
    return texto.includes('materia ya esta seleccionada')
      || texto.includes('ya esta inscrito en esta seccion')
      || texto.includes('ya tiene inscrita esta materia');
  }

  private normalizarMensaje(mensaje: string): string {
    return mensaje
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }
}
