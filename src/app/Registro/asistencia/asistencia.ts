
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { PeriodoAcademicoService } from '../../Services/Admin/PeriodoAcademico/periodo-academico-service';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { EstudiantesSecciones } from '../../Services/Maestro/Secciones/estudiantes-secciones';
import { AsistenciaService } from '../../Services/Maestro/Asistencia/asistencia-service';
import { AsistenciaItem } from '../../../Models/Maestro/asistencia-item';
import { EstudiantesSeccionesItems } from '../../../Models/Maestro/estudiantes-secciones-items';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';

interface PeriodoAcademico {
  id: number | string;
  nombre: string;
}

interface OfertaAcademica {
  id: number | string;
}

interface EstudianteAsistencia extends EstudiantesSeccionesItems {
  estadoId: number | null;
}



@Component({
  selector: 'app-asistencia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistencia.html',
  styleUrl: './asistencia.scss',
})
export class Asistencia implements OnInit {
  periodosAcademicos: PeriodoAcademico[] = [];
  ofertasAcademicas: OfertaAcademica[] = [];

  // Secciones de la oferta seleccionada.
  secciones: SeccionItem[] = [];

  // Todas las secciones recibidas de la API.
  todasLasSecciones: SeccionItem[] = [];

  estudiantes: EstudianteAsistencia[] = [];
  estadosAsistencia = [
    { id: 1, nombre: 'Presente' },
    { id: 2, nombre: 'Ausente' },
  ];

  cargandoEstudiantes = false;
  cargandoSecciones = false;
  guardando = false;
  error = '';

  periodoSeleccionado = '';
  ofertaSeleccionada = '';
  seccionSeleccionada = '';
  fecha = this.obtenerFechaActual();

  modalVisible = false;
  modalTipo: 'error' | 'success' = 'error';
  modalMensaje = '';

  constructor(
    private seccionService: SeccionService,
    private periodoAcademicoService: PeriodoAcademicoService,
    private ofertaAcademicaService: OfertaAcademicaService,
    private estudiantesSeccionesService: EstudiantesSecciones,
    private asistenciaService: AsistenciaService,
    private drf: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarPeriodosAcademicos();
    this.cargarSecciones();
  }

  get ofertaActual(): number {
    const oferta = this.ofertasAcademicas.find(
      item => String(item.id) === String(this.ofertaSeleccionada)
    );

    return Number(oferta?.id ?? 0);
  }

  get seccionActual(): string {
    const seccion = this.secciones.find(
      item => String(item.idSeccion) === String(this.seccionSeleccionada)
    );

    return seccion?.nombre ?? 'Seleccione una sección';
  }

  get maestroActual(): string {
    const seccion = this.secciones.find(
      item => String(item.idSeccion) === String(this.seccionSeleccionada)
    );

    return seccion?.maestro ?? 'Maestro por definir';
  }

  cargarPeriodosAcademicos(): void {
    this.periodoAcademicoService.obtenerPeriodos().subscribe({
      next: (respuesta: any) => {
        const datos = Array.isArray(respuesta)
          ? respuesta
          : respuesta?.data;

        if (!Array.isArray(datos)) {
          console.error(
            'La respuesta de períodos no contiene una lista:',
            respuesta
          );

          this.periodosAcademicos = [];
          return;
        }

        this.periodosAcademicos = datos.map((periodo: any) => ({
          id: periodo.idPeriodo ?? periodo.id ?? periodo.Id,
          nombre: periodo.nombre ?? periodo.Nombre,
        }));

        this.drf.detectChanges();

        console.log(
          'Períodos académicos cargados:',
          this.periodosAcademicos
        );
      },
      error: (error: unknown) => {
        console.error('Error al cargar períodos:', error);
        this.periodosAcademicos = [];
      },
    });
  }

  cargarOferta(periodoId: number): void {
    this.ofertaAcademicaService.obtenerPorPeriodo(periodoId).subscribe({
      next: (respuesta: any) => {
        const datos = Array.isArray(respuesta)
          ? respuesta
          : respuesta?.data;

        if (!Array.isArray(datos)) {
          console.error(
            'La respuesta de ofertas no contiene una lista:',
            respuesta
          );

          this.ofertasAcademicas = [];
          return;
        }

        this.ofertasAcademicas = datos.map((oferta: any) => ({
          id:
            oferta.idOferta ??
            oferta.IdOferta ??
            oferta.id ??
            oferta.Id,
        }));

        this.drf.detectChanges();

        console.log('Ofertas del período:', this.ofertasAcademicas);
      },
      error: (error: unknown) => {
        console.error('Error al cargar ofertas:', error);
        this.ofertasAcademicas = [];
      },
    });
  }

  cambiarPeriodo(): void {
    this.ofertaSeleccionada = '';
    this.seccionSeleccionada = '';

    this.ofertasAcademicas = [];
    this.secciones = [];
    this.estudiantes = [];
    this.error = '';
    this.modalVisible = false;

    if (!this.periodoSeleccionado) {
      return;
    }

    this.cargarOferta(Number(this.periodoSeleccionado));
  }

  cambiarOferta(): void {
    this.seccionSeleccionada = '';
    this.estudiantes = [];
    this.error = '';
    this.modalVisible = false;

    this.filtrarSeccionesPorOferta();
    this.drf.detectChanges();
  }

  cargarSecciones(): void {
    this.cargandoSecciones = true;

    this.seccionService.obtenerSeccion().subscribe({
      next: (respuesta: any) => {
        const datos = Array.isArray(respuesta)
          ? respuesta
          : respuesta?.data ?? respuesta?.$values ?? [];

        this.todasLasSecciones = datos;

        this.filtrarSeccionesPorOferta();

        this.cargandoSecciones = false;
        this.drf.detectChanges();

        console.log('Todas las secciones:', this.todasLasSecciones);
      },
      error: (error: unknown) => {
        console.error('Error al cargar secciones:', error);

        this.todasLasSecciones = [];
        this.secciones = [];
        this.cargandoSecciones = false;
      },
    });
  }

  filtrarSeccionesPorOferta(): void {
    if (!this.ofertaSeleccionada) {
      this.secciones = [];
      return;
    }

    this.secciones = this.todasLasSecciones.filter(
      (seccion: any) =>
        Number(seccion.ofertaAcademica) ===
        Number(this.ofertaSeleccionada)
    );

    console.log('Oferta seleccionada:', this.ofertaSeleccionada);
    console.log('Secciones filtradas:', this.secciones);
  }

  cambiarSeccion(): void {
    this.estudiantes = [];
    this.error = '';
    this.modalVisible = false;

    if (!this.seccionSeleccionada) {
      this.cargandoEstudiantes = false;
      return;
    }

    this.cargandoEstudiantes = true;

    const idSeccion = Number(this.seccionSeleccionada);

    this.estudiantesSeccionesService
      .ObtenerEstudiantesSeccion(idSeccion)
      .subscribe({
        next: (respuesta: any) => {
          console.log('Estudiantes recibidos:', respuesta);

          // Admite una lista directa o una respuesta { data: [...] }.
          const datos = Array.isArray(respuesta)
            ? respuesta
            : respuesta?.data;

          if (!Array.isArray(datos)) {
            console.error(
              'La respuesta de estudiantes no contiene una lista:',
              respuesta
            );

            this.estudiantes = [];
            this.error = 'La respuesta de estudiantes no es válida.';
            this.cargandoEstudiantes = false;
            this.drf.detectChanges();
            return;
          }

          this.estudiantes = datos.map((estudiante: any) => ({
            idInscripcion: estudiante.idInscripcion,
            idDepartamento: estudiante.idDepartamento,
            idEstudiante: estudiante.idEstudiante,
            matricula: estudiante.matricula,
            nombre: estudiante.nombre,
            apellido: estudiante.apellido,
            estadoId: null,
          }));

          this.cargandoEstudiantes = false;
          this.drf.detectChanges();

          console.log('Estudiantes para asistencia:', this.estudiantes);
        },
        error: (error: unknown) => {
          console.error('Error al obtener estudiantes:', error);

          this.estudiantes = [];
          this.cargandoEstudiantes = false;
          this.error = 'No se pudieron cargar los estudiantes.';

          this.drf.detectChanges();
        },
      });
  }

  guardarAsistencia(): void {
    if (this.guardando) {
      return;
    }

    if (!this.seccionSeleccionada) {
      this.mostrarModal('error', 'Debe seleccionar una sección.');
      return;
    }

    if (!this.estudiantes.length) {
      this.mostrarModal(
        'error',
        'No hay estudiantes disponibles para registrar la asistencia.'
      );
      return;
    }

    if (!this.fecha) {
      this.mostrarModal(
        'error',
        'Selecciona una fecha para guardar la asistencia.'
      );
      return;
    }

    const asistencias: AsistenciaItem[] = this.estudiantes.map(estudiante => ({
      idInscripcion: Number(estudiante.idInscripcion),
      fecha: this.fecha,
      idEstadoAsistencia: Number(estudiante.estadoId),
    }));

    if (this.estudiantes.some(estudiante =>
      estudiante.estadoId !== 1 && estudiante.estadoId !== 2
    )) {
      this.mostrarModal(
        'error',
        'Selecciona Presente o Ausente para cada estudiante.'
      );
      return;
    }

    if (asistencias.some(asistencia =>
      !Number.isInteger(asistencia.idInscripcion) ||
      asistencia.idInscripcion <= 0 ||
      ![1, 2].includes(asistencia.idEstadoAsistencia)
    )) {
      this.mostrarModal(
        'error',
        'No se pudo guardar la asistencia porque hay datos inválidos.'
      );
      return;
    }

    this.guardando = true;
    let guardados = 0;
    let errores = 0;
    const total = asistencias.length;

    const finalizarSiCorresponde = (): void => {
      if (guardados + errores !== total) {
        return;
      }

      this.guardando = false;
      if (errores === 0) {
        this.mostrarModal('success', 'Asistencia guardada correctamente.');
      } else {
        this.mostrarModal(
          'error',
          `No se pudieron guardar ${errores} de ${total} asistencias.`
        );
      }

      this.drf.detectChanges();
    };

    asistencias.forEach(asistencia => {
      this.asistenciaService.registrarAsistencia(asistencia).subscribe({
        next: () => {
          guardados++;
          finalizarSiCorresponde();
        },
        error: (error: unknown) => {
          console.error('Error al guardar asistencia:', error);
          errores++;
          finalizarSiCorresponde();
        },
      });
    });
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
