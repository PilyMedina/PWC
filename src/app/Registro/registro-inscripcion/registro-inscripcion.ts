import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { finalize, timeout, TimeoutError } from 'rxjs';
import { BuscarEstudianteItem } from '../../../Models/Registro/Estudiante/buscar-estudiante-item';
import { RegistroMateriaItem } from '../../../Models/Registro/Inscripcion/registro-materia-item';
import { RegistroSeleccionarMateria } from '../../../Models/Registro/Inscripcion/registro-seleccionar-materia';
import { EstudianteService } from '../../Services/Registro/Estudiante/estudiante-service';
import { RegistroInscripcionService } from '../../Services/Registro/Inscripcion/registro-inscripcion-service';
import { OfertaItem } from '../../../Models/Admin/OfertaAcademica/oferta-item';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';
import { OnInit } from '@angular/core';
@Component({
  selector: 'app-registro-inscripcion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './registro-inscripcion.html',
  styleUrl: './registro-inscripcion.scss',
})
export class RegistroInscripcion implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly estudianteService = inject(EstudianteService);
  private readonly inscripcionService = inject(RegistroInscripcionService);
  private readonly ofertaService = inject(OfertaAcademicaService);
  private readonly cdr = inject(ChangeDetectorRef);

  ofertaActiva: OfertaItem | null = null;
  idOfertaSeleccionada: number | null = null;
  cargandoOferta = false;
  filtro = '';
  estudiantes: BuscarEstudianteItem[] = [];
  estudianteSeleccionado: BuscarEstudianteItem | null = null;
  materias: RegistroMateriaItem[] = [];
  matricula = '';
  departamento = '';
  busquedaRealizada = false;
  materiasConsultadas = false;
  cargandoBusqueda = false;
  cargandoMaterias = false;
  operacionEnCurso: 'inscribir' | 'retirar' | null = null;
  idSeccionEnProceso: number | null = null;
  idInscripcionEnProceso: number | null = null;
  error = '';
  mensajeExito = '';

  ngOnInit(): void {
  this.cargandoOferta = true;
  this.error = '';

  this.ofertaService.obtenerOfertaActiva()
    .pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => {
        this.cargandoOferta = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: (oferta) => {
        console.log('Oferta activa recibida:', oferta);

        if (!oferta || oferta.idOferta <= 0 || !oferta.activa) {
          this.error = 'No hay una oferta académica activa.';
          return;
        }

        this.ofertaActiva = oferta;
        this.idOfertaSeleccionada = oferta.idOferta;
      },
      error: (error: unknown) => {
        console.error('Error obteniendo oferta activa:', error);
        this.error = 'No se pudo obtener la oferta académica activa.';
      }
    });
}

  get materiasInscritas(): RegistroMateriaItem[] {
    return this.materias.filter((materia) => materia.inscrita);
  }

  get materiasDisponibles(): RegistroMateriaItem[] {
    return this.materias.filter((materia) => !materia.inscrita);
  }

  get seccionesConCuposDisponibles(): number {
    return this.materiasDisponibles.filter((materia) => materia.disponibles > 0).length;
  }

 
buscarEstudiantes(): void {
  const texto = this.filtro.trim();

  this.error = '';
  this.mensajeExito = '';
  this.estudiantes = [];
  this.busquedaRealizada = false;

  if (!texto) {
    this.error = 'Escribe un nombre o matrícula para buscar.';
    return;
  }

  if (
    this.cargandoBusqueda ||
    this.cargandoMaterias ||
    this.operacionEnCurso !== null
  ) {
    return;
  }

  this.estudianteSeleccionado = null;
  this.materias = [];
  this.matricula = '';
  this.departamento = '';
  this.materiasConsultadas = false;

  this.cargandoBusqueda = true;

  this.estudianteService
    .buscarEstudiantes(texto)
    .pipe(
      timeout({ first: 15000 }),
      takeUntilDestroyed(this.destroyRef),
      finalize(() => {
        this.cargandoBusqueda = false;
        if (!this.destroyRef.destroyed) {
          this.cdr.detectChanges();
        }
      })
    )
    .subscribe({
      next: (respuesta) => {
        console.log('Estudiantes recibidos:', respuesta);

        if (!Array.isArray(respuesta)) {
          this.error = 'El servidor devolvió una respuesta inesperada.';
          return;
        }

        this.estudiantes = respuesta;
        this.busquedaRealizada = true;

        if (respuesta.length === 0) {
          this.error = 'No se encontraron estudiantes con ese criterio.';
        }
      },

      error: (error: unknown) => {
        console.error('Error buscando estudiantes:', error);

        if (
          error instanceof Error &&
          error.name === 'TimeoutError'
        ) {
          this.error =
            'La búsqueda tardó demasiado. Verifica que el servidor esté funcionando.';
          return;
        }

        this.error = this.mensajeErrorHttp(error);
      },
    });
}

  seleccionarEstudiante(estudiante: BuscarEstudianteItem): void {
    if (this.cargandoMaterias || this.operacionEnCurso !== null) {
      return;
    }

    if (estudiante.idEstudiante <= 0) {
      this.error = 'No se pudo identificar al estudiante seleccionado.';
      return;
    }

    this.estudianteSeleccionado = estudiante;
    this.estudiantes = [];
    this.matricula = '';
    this.departamento = '';
    this.materiasConsultadas = false;
    this.materias = [];
    this.error = '';
    this.mensajeExito = '';
    this.consultarMaterias(estudiante.idEstudiante);
  }

  inscribirMateria(materia: RegistroMateriaItem): void {
    const estudiante = this.estudianteSeleccionado;
    if (
      !estudiante ||
      estudiante.idEstudiante <= 0 ||
      materia.inscrita ||
      materia.disponibles <= 0 ||
      this.cargandoMaterias ||
      this.operacionEnCurso !== null
    ) {
      return;
    }

    const confirmado = window.confirm(
      `¿Deseas inscribir ${materia.nombreMateria} en la sección ${materia.nombreSeccion}?`
    );
    if (!confirmado) {
      return;
    }

    const datos: RegistroSeleccionarMateria = {
      idEstudiante: estudiante.idEstudiante,
      idSeccion: materia.idSeccion,
    };

    this.error = '';
    this.mensajeExito = '';
    this.operacionEnCurso = 'inscribir';
    this.idSeccionEnProceso = materia.idSeccion;

    this.inscripcionService
      .seleccionarMateria(datos)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (respuesta) => {
          this.mensajeExito = respuesta.mensaje;
          this.operacionEnCurso = null;
          this.idSeccionEnProceso = null;
          this.consultarMaterias(estudiante.idEstudiante);
          this.cdr.detectChanges();
        },
        error: (error: unknown) => {
          this.error = this.mensajeErrorHttp(error);
          this.operacionEnCurso = null;
          this.idSeccionEnProceso = null;
          this.cdr.detectChanges();
        },
      });
  }

  retirarMateria(materia: RegistroMateriaItem): void {
    const idInscripcion = materia.idInscripcion;
    const estudiante = this.estudianteSeleccionado;
    if (
      !estudiante ||
      idInscripcion === null ||
      materia.inscrita !== true ||
      this.cargandoMaterias ||
      this.operacionEnCurso !== null
    ) {
      return;
    }

    const confirmado = window.confirm(
      `¿Deseas retirar ${materia.nombreMateria} de la sección ${materia.nombreSeccion}?`
    );
    if (!confirmado) {
      return;
    }

    this.error = '';
    this.mensajeExito = '';
    this.operacionEnCurso = 'retirar';
    this.idInscripcionEnProceso = idInscripcion;

    this.inscripcionService
      .retirarMateria(idInscripcion)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (respuesta) => {
          this.mensajeExito = respuesta.mensaje;
          this.operacionEnCurso = null;
          this.idInscripcionEnProceso = null;
          this.consultarMaterias(estudiante.idEstudiante);
          this.cdr.detectChanges();
        },
        error: (error: unknown) => {
          this.error = this.mensajeErrorHttp(error);
          this.operacionEnCurso = null;
          this.idInscripcionEnProceso = null;
          this.cdr.detectChanges();
        },
      });
  }


private consultarMaterias(idEstudiante: number): void {
  if (idEstudiante <= 0) {
    this.error = 'No se pudo identificar al estudiante.';
    return;
  }

  if (!this.idOfertaSeleccionada) {
    this.error = 'No hay una oferta académica seleccionada.';
    return;
  }

  this.cargandoMaterias = true;
  this.materiasConsultadas = false;
  this.error = '';

  this.inscripcionService
    .obtenerMateriasEstudiante(
      idEstudiante,
      this.idOfertaSeleccionada
    )
    .pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => {
        this.cargandoMaterias = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: (respuesta) => {
        console.log('Materias recibidas:', respuesta);

        this.materias = respuesta.materias;
        this.matricula = respuesta.matricula;
        this.departamento = respuesta.departamento;
        this.materiasConsultadas = true;
      },
      error: (error: unknown) => {
        console.error('Error consultando materias:', error);

        this.materias = [];
        this.materiasConsultadas = false;
        this.error = this.mensajeErrorHttp(error);
      }
    });
}


  private mensajeErrorHttp(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
      return 'Ocurrió un error inesperado. Inténtalo de nuevo.';
    }

    const mensajeBackend = this.extraerMensajeBackend(error.error);
    if (mensajeBackend) {
      return mensajeBackend;
    }

    switch (error.status) {
      case 0:
        return 'No se pudo conectar con el servidor. Verifica tu conexión e inténtalo de nuevo.';
      case 400:
        return 'La solicitud contiene datos inválidos. Revisa la información e inténtalo de nuevo.';
      case 401:
        return 'Tu sesión no está autenticada o ha vencido. Inicia sesión nuevamente.';
      case 403:
        return 'No tienes permiso para acceder a esta función.';
      case 404:
        return 'No se encontró el estudiante, la sección o la inscripción solicitada.';
      case 409:
        return 'No se pudo completar la operación por un conflicto de inscripción o disponibilidad.';
      case 500:
        return 'Ocurrió un error en el servidor. Inténtalo de nuevo más tarde.';
      default:
        return 'No se pudo completar la solicitud. Inténtalo de nuevo.';
    }
  }

  private extraerMensajeBackend(respuesta: unknown): string | null {
    if (
      typeof respuesta === 'object' &&
      respuesta !== null &&
      'mensaje' in respuesta &&
      typeof respuesta.mensaje === 'string' &&
      respuesta.mensaje.trim()
    ) {
      return respuesta.mensaje;
    }

    return null;
  }
}
