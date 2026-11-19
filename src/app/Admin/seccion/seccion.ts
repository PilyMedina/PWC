import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

import { HorarioItem } from '../../../Models/Admin/Horario/horario-item';
import { MateriaItem } from '../../../Models/Admin/Materia/materia-item';
import { MaestroItem } from '../../../Models/Admin/Maestros/maestro-item';
import { PeriodoItem } from '../../../Models/Admin/PeriodoAcademico/periodo-item';
import { SeccionForm } from '../../../Models/Admin/Secciones/seccion-form';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';
import { HorarioService } from '../../Services/Admin/Horario/horario-service';
import { Maestro } from '../../Services/Admin/Maestro/maestro';
import { MateriaService } from '../../Services/Admin/Materia/materia-service';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';
import { PeriodoAcademicoService } from '../../Services/Admin/PeriodoAcademico/periodo-academico-service';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';

type SeccionExistente = Omit<SeccionItem, 'idSeccion'> & {
  idSeccion?: number;
  idHorario?: number | string;
  IdHorario?: number | string;
  idAula?: number;
  idOferta?: number | string;
  IdOferta?: number | string;
  ofertaAcademica?: number | string;
};

interface OfertaOpcion {
  idOferta: number;
  nombre: string;
}

@Component({
  selector: 'app-seccion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './seccion.html',
  styleUrl: './seccion.scss',
})
export class Seccion implements OnInit {
  private readonly seccionService = inject(SeccionService);
  private readonly periodoService = inject(PeriodoAcademicoService);
  private readonly ofertaService = inject(OfertaAcademicaService);
  private readonly materiaService = inject(MateriaService);
  private readonly maestroService = inject(Maestro);
  private readonly horarioService = inject(HorarioService);
  private readonly cdRef = inject(ChangeDetectorRef);

  readonly estadosSeccion = [
    { id: 1, nombre: 'Abierta' },
    { id: 2, nombre: 'Cerrada' },
  ];

  periodos: PeriodoItem[] = [];
  ofertas: OfertaOpcion[] = [];
  materias: MateriaItem[] = [];
  maestros: MaestroItem[] = [];
  horarios: HorarioItem[] = [];
  seccionesExistentes: SeccionExistente[] = [];

  periodoSeleccionado: number | null = null;
  periodoConsultaSeleccionado: number | null = null;
  ofertaConsultaSeleccionada: number | null = null;
  ofertasConsulta: OfertaOpcion[] = [];
  cargandoDatos = false;
  cargandoOfertas = false;
  cargandoOfertasConsulta = false;
  guardando = false;

  modalVisible = false;
  modalTipo: 'error' | 'success' = 'error';
  modalMensaje = '';

  seccionForm: SeccionForm = this.formularioInicial();

  ngOnInit(): void {
    this.cargarDatos();
  }

  get formularioValido(): boolean {
    const idPeriodo = Number(this.periodoSeleccionado);
    const idOferta = Number(this.seccionForm.idOferta);
    const idMateria = Number(this.seccionForm.idMateria);
    const idMaestro = Number(this.seccionForm.idMaestro);
    const idHorario = Number(this.seccionForm.idHorario);
    const idEstadoSeccion = Number(this.seccionForm.idEstadoSeccion);
    const cupoMaximo = Number(this.seccionForm.cupoMaximo);

    return (
      this.seccionForm.nombre.trim().length > 0 &&
      Number.isInteger(idPeriodo) && idPeriodo > 0 &&
      Number.isInteger(idOferta) && idOferta > 0 &&
      Number.isInteger(idMateria) && idMateria > 0 &&
      Number.isInteger(idMaestro) && idMaestro > 0 &&
      Number.isInteger(idHorario) && idHorario > 0 &&
      Number.isInteger(idEstadoSeccion) && idEstadoSeccion > 0 &&
      Number.isInteger(cupoMaximo) && cupoMaximo > 0
    );
  }

  get seccionesFiltradas(): SeccionExistente[] {
    if (this.ofertaConsultaSeleccionada === null) {
      return [];
    }

    return this.seccionesExistentes.filter(seccion =>
      Number(
        seccion.ofertaAcademica ?? seccion.idOferta ?? seccion.IdOferta
      ) === Number(this.ofertaConsultaSeleccionada)
    );
  }

  etiquetaHorarioSeccion(seccion: SeccionExistente): string {
    const idHorario = Number(seccion.idHorario ?? seccion.IdHorario);
    const horario = this.horarios.find(
      item => item.idHorario === idHorario
    );

    if (horario) {
      return this.etiquetaHorario(horario);
    }

    return [seccion.horario, seccion.aula].filter(Boolean).join(' · ');
  }

  cargarDatos(): void {
    this.cargandoDatos = true;

    forkJoin({
      periodos: this.periodoService.obtenerPeriodos(),
      materias: this.materiaService.obtenerMaterias(),
      maestros: this.maestroService.obtenerMaestros(),
      horarios: this.horarioService.obtenerHorarios(),
      secciones: this.seccionService.obtenerSeccion(),
    }).subscribe({
      next: (datos) => {
  console.log('RESPUESTA COMPLETA:', datos);
  console.log('PERIODOS:', datos.periodos);
  console.log('MATERIAS:', datos.materias);
  console.log('MAESTROS:', datos.maestros);
  console.log('HORARIOS:', datos.horarios);
  console.log('SECCIONES:', datos.secciones);

  this.periodos = this.extraerLista<PeriodoItem>(datos.periodos);
  this.materias = this.extraerLista<MateriaItem>(datos.materias);
  this.maestros = this.extraerLista<MaestroItem>(datos.maestros);
  this.horarios = this.extraerLista<HorarioItem>(datos.horarios);
  this.seccionesExistentes =
    this.extraerLista<SeccionExistente>(datos.secciones);

  console.log('LISTAS CARGADAS:', {
    periodos: this.periodos,
    materias: this.materias,
    maestros: this.maestros,
    horarios: this.horarios,
    secciones: this.seccionesExistentes
  });

  this.cargandoDatos = false;
  this.cdRef.detectChanges();

      },
      error: (error: unknown) => {
        this.cargandoDatos = false;
        this.mostrarModal('error', this.extraerMensajeError(error));
        this.cdRef.detectChanges();
      },
    });
  }

  cambiarPeriodo(): void {
    this.seccionForm.idOferta = 0;
    this.ofertas = [];

    if (this.periodoSeleccionado === null) {
      return;
    }

    this.cargandoOfertas = true;
    this.ofertaService.obtenerPorPeriodo(this.periodoSeleccionado).subscribe({
      next: (respuesta: unknown) => {
        this.ofertas = this.extraerOfertas(respuesta);
        this.cargandoOfertas = false;
        this.cdRef.detectChanges();
      },
      error: (error: unknown) => {
        this.cargandoOfertas = false;
        this.mostrarModal('error', this.extraerMensajeError(error));
        this.cdRef.detectChanges();
      },
    });
  }

  cambiarPeriodoConsulta(): void {
    this.ofertaConsultaSeleccionada = null;
    this.ofertasConsulta = [];

    if (this.periodoConsultaSeleccionado === null) {
      return;
    }

    this.cargandoOfertasConsulta = true;
    this.ofertaService
      .obtenerPorPeriodo(this.periodoConsultaSeleccionado)
      .subscribe({
        next: (respuesta: unknown) => {
          this.ofertasConsulta = this.extraerOfertas(respuesta);
          this.cargandoOfertasConsulta = false;
          this.cdRef.detectChanges();
        },
        error: (error: unknown) => {
          this.cargandoOfertasConsulta = false;
          this.mostrarModal('error', this.extraerMensajeError(error));
          this.cdRef.detectChanges();
        },
      });
  }

  private extraerOfertas(respuesta: unknown): OfertaOpcion[] {
    return this.extraerLista<Record<string, unknown>>(respuesta)
      .map(oferta => ({
        idOferta: Number(
          oferta['IdOferta'] ??
          oferta['idOferta'] ??
          oferta['id'] ??
          oferta['Id']
        ),
        nombre: String(oferta['Nombre'] ?? oferta['nombre'] ?? ''),
      }))
      .filter(oferta => Number.isInteger(oferta.idOferta) && oferta.idOferta > 0);
  }

  etiquetaHorario(horario: HorarioItem): string {
    const dia = this.etiquetaDia(horario.dia);
    return `${dia}, ${horario.horaInicio} - ${horario.horaFin} · ${horario.aula}`;
  }

  guardarSeccion(): void {
    if (this.guardando) {
      return;
    }

    if (this.cargandoDatos || this.cargandoOfertas) {
      this.mostrarModal('error', 'Espera a que terminen de cargar los datos.');
      return;
    }

    if (!this.formularioValido) {
      this.mostrarModal('error', 'Completa todos los campos con valores válidos.');
      return;
    }

    const nombreNormalizado = this.normalizar(this.seccionForm.nombre);
    if (
      this.seccionesExistentes.some(
        seccion => this.normalizar(seccion.nombre) === nombreNormalizado
      )
    ) {
      this.mostrarModal('error', 'Ya existe una sección con ese nombre.');
      return;
    }

    if (this.horarioYAulaDuplicados()) {
      this.mostrarModal(
        'error',
        'Ya existe una sección en ese horario y aula.'
      );
      return;
    }

    const payload: SeccionForm = {
      ...this.seccionForm,
      nombre: this.seccionForm.nombre.trim(),
      idOferta: Number(this.seccionForm.idOferta),
      idMateria: Number(this.seccionForm.idMateria),
      idMaestro: Number(this.seccionForm.idMaestro),
      idHorario: Number(this.seccionForm.idHorario),
      idEstadoSeccion: Number(this.seccionForm.idEstadoSeccion),
      cupoMaximo: Number(this.seccionForm.cupoMaximo),
    };

    this.guardando = true;
    this.seccionService.crearSeccion(payload).subscribe({
      next: () => {
        this.guardando = false;
        this.agregarSeccionCreada(payload);
        this.mostrarModal('success', 'La sección se creó correctamente.');
        this.seccionForm = this.formularioInicial();
        this.periodoSeleccionado = null;
        this.ofertas = [];
        this.cdRef.detectChanges();
      },
      error: (error: unknown) => {
        this.guardando = false;
        this.mostrarModal('error', this.extraerMensajeError(error));
        this.cdRef.detectChanges();
      },
    });
  }

  cerrarModal(): void {
    this.modalVisible = false;
    this.modalMensaje = '';
  }

  private agregarSeccionCreada(seccion: SeccionForm): void {
    const horario = this.horarios.find(
      item => item.idHorario === seccion.idHorario
    );
    const maestro = this.maestros.find(
      item => item.idMaestro === seccion.idMaestro
    );
    const materia = this.materias.find(
      item => item.idMateria === seccion.idMateria
    );

    this.seccionesExistentes = [
      ...this.seccionesExistentes,
      {
        idHorario: seccion.idHorario,
        idAula: horario?.idAula,
        ofertaAcademica: seccion.idOferta,
        nombre: seccion.nombre,
        maestro: maestro?.nombreCompleto ?? '',
        horario: horario
          ? this.normalizarHorario(
              horario.dia,
              horario.horaInicio,
              horario.horaFin
            )
          : '',
        aula: horario?.aula ?? '',
        cupoMaximo: seccion.cupoMaximo,
        materia: materia?.nombre ?? '',
      },
    ];
   }

  private horarioYAulaDuplicados(): boolean {
    const horarioSeleccionado = this.horarios.find(
      horario => horario.idHorario === this.seccionForm.idHorario
    );

    if (!horarioSeleccionado) {
      return false;
    }

    const horarioCanonico = this.normalizarHorario(
      horarioSeleccionado.dia,
      horarioSeleccionado.horaInicio,
      horarioSeleccionado.horaFin
    );
    const aulaSeleccionada = this.normalizar(horarioSeleccionado.aula);

    return this.seccionesExistentes.some(seccion => {
      const datos = seccion as SeccionExistente;
      const mismaAula =
        datos.idAula !== undefined
          ? Number(datos.idAula) === Number(horarioSeleccionado.idAula)
          : this.normalizar(datos.aula) === aulaSeleccionada;
      const mismoHorario =
        (datos.idHorario !== undefined &&
          Number(datos.idHorario) === Number(horarioSeleccionado.idHorario)) ||
        this.normalizar(datos.horario) === horarioCanonico;

      return mismaAula && mismoHorario;
    });
  }

  private extraerLista<T>(respuesta: unknown): T[] {
    if (Array.isArray(respuesta)) {
      return respuesta as T[];
    }

    if (respuesta && typeof respuesta === 'object') {
      const cuerpo = respuesta as {
        data?: unknown;
        $values?: unknown;
      };
      if (Array.isArray(cuerpo.data)) {
        return cuerpo.data as T[];
      }
      if (Array.isArray(cuerpo.$values)) {
        return cuerpo.$values as T[];
      }
    }

    throw new Error('La API devolvió una respuesta de lista no válida.');
  }

  private extraerMensajeError(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
      if (error instanceof Error && error.message.trim()) {
        return error.message;
      }

      return 'No se pudo completar la solicitud. Intenta nuevamente.';
    }

    if (typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    if (error.error && typeof error.error === 'object') {
      const cuerpo = error.error as Record<string, unknown>;
      const erroresValidacion = cuerpo['errors'];

      if (erroresValidacion && typeof erroresValidacion === 'object') {
        const mensajes = Object.entries(
          erroresValidacion as Record<string, unknown>
        ).flatMap(([campo, valor]) => {
          const lista = Array.isArray(valor) ? valor : [valor];
          return lista
            .filter((mensaje): mensaje is string =>
              typeof mensaje === 'string' && mensaje.trim().length > 0
            )
            .map(mensaje => `${campo}: ${mensaje}`);
        });

        if (mensajes.length) {
          return mensajes.join('\n');
        }
      }

      for (const propiedad of ['message', 'Message', 'title', 'detail']) {
        const mensaje = cuerpo[propiedad];
        if (typeof mensaje === 'string' && mensaje.trim()) {
          return mensaje;
        }
      }
    }

    return 'No se pudo completar la solicitud. Intenta nuevamente.';
  }

  private etiquetaDia(dia: string): string {
    const dias: Record<string, string> = {
      '1': 'Lunes',
      '2': 'Martes',
      '3': 'Miércoles',
      '4': 'Jueves',
      '5': 'Viernes',
      '6': 'Sábado',
      '7': 'Domingo',
    };

    return dias[dia] ?? dia;
  }

  private normalizarHorario(dia: string, inicio: string, fin: string): string {
    return this.normalizar(`${this.etiquetaDia(dia)} ${inicio} ${fin}`);
  }

  private normalizar(valor: string | null | undefined): string {
    return (valor ?? '')
      .trim()
      .toLocaleLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\s,·–—-]+/g, ' ');
  }

  private mostrarModal(tipo: 'error' | 'success', mensaje: string): void {
    this.modalTipo = tipo;
    this.modalMensaje = mensaje;
    this.modalVisible = true;
  }

  private formularioInicial(): SeccionForm {
    return {
      idOferta: 0,
      nombre: '',
      idMaestro: 0,
      idHorario: 0,
      idMateria: 0,
      cupoMaximo: 0,
      idEstadoSeccion: 0,
    };
  }
}
