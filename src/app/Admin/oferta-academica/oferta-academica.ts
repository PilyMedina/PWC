import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';
import { PeriodoAcademicoService } from '../../Services/Admin/PeriodoAcademico/periodo-academico-service';
import { PeriodoItem } from '../../../Models/Admin/PeriodoAcademico/periodo-item';
import { OfertaForm } from '../../../Models/Admin/OfertaAcademica/oferta-form';
import { OfertaItem } from '../../../Models/Admin/OfertaAcademica/oferta-item';

@Component({
  selector: 'app-oferta-academica',
  imports: [CommonModule, FormsModule],
  templateUrl: './oferta-academica.html',
  styleUrl: './oferta-academica.scss',
})
export class OfertaAcademica implements OnInit {
  private ofertaAcademicaService = inject(OfertaAcademicaService);
  private periodoAcademicoService = inject(PeriodoAcademicoService);
  private cdRef = inject(ChangeDetectorRef);

  periodos: PeriodoItem[] = [];
  ofertaActiva: OfertaItem | null = null;
  cargandoOferta = false;
  mensajeErrorOferta = '';

  ofertasConsulta: OfertaItem[] = [];
  periodoConsultaSeleccionado: number | null = null;
  cargandoOfertasConsulta = false;
  ofertaEdicion: OfertaItem = {
    idOferta: 0,
    idPeriodo: 0,
    activa: false,
    nombre: '',
    periodo: '',
  };
  modalEdicionVisible = false;
  actualizandoOferta = false;

  idPeriodoSeleccionado: number | null = null;
  activa: boolean | null = null;
  Nombre: string = "";

  cargandoPeriodos = false;
  guardando = false;

  mensajeExito = '';
  mensajeError = '';
  modalErrorVisible = false;

  ngOnInit(): void {
    this.cargarPeriodos();
    this.cargarOfertaActiva();
  }

  cargarOfertaActiva(): void {
    this.cargandoOferta = true;
    this.mensajeErrorOferta = '';

    this.ofertaAcademicaService.obtenerOfertaActiva().subscribe({
      next: (oferta) => {
        this.ofertaActiva = oferta?.activa ? oferta : null;
        this.cargandoOferta = false;
        this.cdRef.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.cargandoOferta = false;

        if (error.status === 404) {
          this.ofertaActiva = null;
          this.cdRef.detectChanges();
          return;
        }

        console.error('Error al obtener la oferta académica activa:', error);
        this.mensajeErrorOferta = 'No se pudo consultar la oferta académica activa.';
        this.cdRef.detectChanges();
      },
    });
  }

   cargarPeriodos(): void {
    this.cargandoPeriodos = true;
    this.mensajeError = '';

    this.periodoAcademicoService.obtenerPeriodos().subscribe({
      next: (respuesta) => {
        this.periodos = respuesta;
        this.cargandoPeriodos = false;

        this.cdRef.detectChanges();
      },

      error: (error) => {
        console.error('Error al obtener los períodos académicos:', error);

        this.periodos = [];
        this.cargandoPeriodos = false;
        this.mostrarError('No se pudieron cargar los períodos académicos.');

        this.cdRef.detectChanges();
      }
    });
  }

  cambiarPeriodoConsulta(): void {
    this.ofertasConsulta = [];
    if (this.periodoConsultaSeleccionado === null) {
      return;
    }

    const periodoId = this.periodoConsultaSeleccionado;
    this.cargandoOfertasConsulta = true;
    this.ofertaAcademicaService.obtenerPorPeriodo(periodoId).subscribe({
      next: (respuesta: unknown) => {
        if (this.periodoConsultaSeleccionado !== periodoId) {
          return;
        }

        try {
          this.ofertasConsulta = this.normalizarOfertas(respuesta, periodoId);
        } catch (error) {
          console.error('Respuesta inválida al consultar ofertas académicas:', error);
          this.ofertasConsulta = [];
          this.mostrarError('No se pudieron interpretar las ofertas del período seleccionado.');
        }

        this.cargandoOfertasConsulta = false;
        this.cdRef.detectChanges();
      },
      error: (error: unknown) => {
        if (this.periodoConsultaSeleccionado !== periodoId) {
          return;
        }

        console.error('Error al obtener las ofertas del período:', error);
        this.cargandoOfertasConsulta = false;
        this.mostrarError('No se pudieron cargar las ofertas del período seleccionado.');
        this.cdRef.detectChanges();
      },
    });
  }

  editarOferta(oferta: OfertaItem): void {
    this.ofertaEdicion = { ...oferta };
    this.modalEdicionVisible = true;
  }

  actualizarOfertaSeleccionada(): void {
    const nombre = this.ofertaEdicion.nombre.trim();
    const idPeriodo = Number(this.ofertaEdicion.idPeriodo);
    const periodo = this.periodos.find(item => item.id === idPeriodo);

    if (!nombre) {
      this.mostrarError('Debe ingresar el nombre de la oferta académica.');
      return;
    }

    if (!Number.isInteger(idPeriodo) || !periodo) {
      this.mostrarError('Debe seleccionar un período académico válido.');
      return;
    }

    const ofertaActualizada: OfertaItem = {
      ...this.ofertaEdicion,
      idPeriodo,
      nombre,
      periodo: periodo.nombre,
    };

    this.actualizandoOferta = true;
    this.ofertaAcademicaService.actualizarOferta(ofertaActualizada).subscribe({
      next: () => {
        this.ofertasConsulta = this.ofertasConsulta
          .filter(oferta => oferta.idOferta !== ofertaActualizada.idOferta ||
            ofertaActualizada.idPeriodo === this.periodoConsultaSeleccionado)
          .map(oferta => oferta.idOferta === ofertaActualizada.idOferta
            ? ofertaActualizada
            : oferta);
        this.actualizandoOferta = false;
        this.modalEdicionVisible = false;
        this.mensajeExito = 'La oferta académica se actualizó correctamente.';
        this.cargarOfertaActiva();
        this.cdRef.detectChanges();
      },
      error: (error: unknown) => {
        console.error('Error al actualizar la oferta académica:', error);
        this.actualizandoOferta = false;
        this.mostrarError(this.extraerMensajeError(error));
        this.cdRef.detectChanges();
      },
    });
  }

  cerrarModalEdicion(): void {
    if (!this.actualizandoOferta) {
      this.modalEdicionVisible = false;
    }
  }

  private normalizarOfertas(respuesta: unknown, idPeriodo: number): OfertaItem[] {
    let elementos: unknown[];
    if (Array.isArray(respuesta)) {
      elementos = respuesta;
    } else if (respuesta && typeof respuesta === 'object') {
      const cuerpo = respuesta as { data?: unknown; $values?: unknown };
      const lista = Array.isArray(cuerpo.data) ? cuerpo.data : cuerpo.$values;
      if (!Array.isArray(lista)) {
        throw new Error('La API no devolvió una lista de ofertas.');
      }
      elementos = lista;
    } else {
      throw new Error('La API no devolvió una lista de ofertas.');
    }

    return elementos.map(elemento => {
      if (!elemento || typeof elemento !== 'object') {
        throw new Error('La API devolvió una oferta no válida.');
      }

      const datos = elemento as Record<string, unknown>;
      const idOferta = Number(datos['idOferta'] ?? datos['IdOferta'] ?? datos['id']);
      const periodoId = Number(datos['idPeriodo'] ?? datos['IdPeriodo'] ?? idPeriodo);
      const nombre = datos['nombre'] ?? datos['Nombre'];
      const activaValor = datos['activa'] ?? datos['Activa'];
      const activaEsValida =
        typeof activaValor === 'boolean' ||
        activaValor === 0 ||
        activaValor === 1 ||
        activaValor === 'true' ||
        activaValor === 'false';

      if (
        !Number.isInteger(idOferta) ||
        idOferta <= 0 ||
        !Number.isInteger(periodoId) ||
        typeof nombre !== 'string' ||
        !nombre.trim() ||
        !activaEsValida
      ) {
        throw new Error('La API devolvió datos incompletos para una oferta.');
      }

      const periodoNombre = datos['periodo'] ?? datos['Periodo'];
      return {
        idOferta,
        idPeriodo: periodoId,
        activa: activaValor === true || activaValor === 1 || activaValor === 'true',
        nombre: nombre.trim(),
        periodo: typeof periodoNombre === 'string'
          ? periodoNombre
          : this.periodos.find(item => item.id === periodoId)?.nombre ?? '',
      };
    });
  }

  private extraerMensajeError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (typeof error.error === 'string' && error.error.trim()) {
        return error.error;
      }

      const cuerpo = error.error as Record<string, unknown> | null;
      for (const propiedad of ['detail', 'message', 'title', 'Message']) {
        const mensaje = cuerpo?.[propiedad];
        if (typeof mensaje === 'string' && mensaje.trim()) {
          return mensaje;
        }
      }
    }

    return 'No se pudo actualizar la oferta académica.';
  }

   guardar(): void {

    this.mensajeExito = '';
    this.mensajeError = '';

    const nombre = this.Nombre.trim();
    if (!nombre) {
      this.mostrarError('Debe ingresar el nombre de la oferta académica.');
      return;
    }

    if (this.idPeriodoSeleccionado === null) {
      this.mostrarError('Debe seleccionar un período académico.');
      return;
    }

    if (this.activa === null) {
      this.mostrarError('Debe seleccionar si la oferta está activa.');
      return;
    }

    const oferta: OfertaForm = {
      IdPeriodo: this.idPeriodoSeleccionado,
      Activa: this.activa,
      Nombre: nombre
    };
    this.guardando = true;

    this.ofertaAcademicaService.crearOferta(oferta).subscribe({
      next: (respuesta) => {
        console.log('Oferta académica creada:', respuesta);

        this.mensajeExito = 'La oferta académica se creó correctamente.';
        this.guardando = false;

        this.idPeriodoSeleccionado = null;
        this.activa = null;
        this.Nombre = '';

        this.cargarOfertaActiva();
        this.cdRef.detectChanges();
      },
      
error: (error) => {
  console.error('Error al crear la oferta académica:', error);

  const mensaje =
    error?.error?.detail ||
    error?.error?.message ||
    error?.error?.title ||
    'No se pudo crear la oferta académica.';

  this.mostrarError(mensaje);

  this.guardando = false;
  this.cdRef.detectChanges();
}

    });
  }

  cerrarModalError(): void {
    this.modalErrorVisible = false;
    this.mensajeError = '';
  }

  private mostrarError(mensaje: string): void {
    this.mensajeError = mensaje;
    this.modalErrorVisible = true;
  }
}