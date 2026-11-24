import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { EMPTY, Subject, catchError, finalize, switchMap } from 'rxjs';
import { AccionAuditoria } from '../../../Models/Admin/Accion/accion-auditoria';
import { ConsultaAuditoria } from '../../../Models/Admin/Accion/consulta-auditoria';
import { RespuestaAuditoria } from '../../../Models/Admin/Accion/respuesta-auditoria';
import { AccionAuditoriaService } from '../../Services/Admin/Accion/accion-auditoria-service';

@Component({
  selector: 'app-accion',
  standalone: true,
  imports: [DatePipe, FormsModule],
  templateUrl: './accion.html',
  styleUrl: './accion.scss',
})
export class Accion implements OnInit {
  private readonly auditoriaService = inject(AccionAuditoriaService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly consultas = new Subject<ConsultaAuditoria>();

  filtros: ConsultaAuditoria = {
    fechaDesde: null,
    fechaHasta: null,
    idUsuario: null,
    accion: '',
    entidad: null,
    exito: null,
    pagina: 1,
    tamanoPagina: 10,
  };
  respuesta: RespuestaAuditoria = {
    pagina: 1,
    tamanoPagina: 10,
    total: 0,
    registros: [],
  };
  categoriasAuditoria: string[] = [];
  cargando = false;
  error = '';
  panelCategoriaAbierto = false;

  ngOnInit(): void {
    this.consultas
      .pipe(
        switchMap((consulta) => {
          this.cargando = true;
          this.error = '';

          return this.auditoriaService.consultar(consulta).pipe(
            catchError((error: unknown) => {
              console.error('Error al consultar la auditoría:', error);
              this.respuesta = this.respuestaVacia(consulta.pagina, consulta.tamanoPagina);
              this.error = this.mensajeError(error);
              return EMPTY;
            }),
            finalize(() => {
              this.cargando = false;
              if (!this.destroyRef.destroyed) {
                this.cdr.detectChanges();
              }
            })
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((respuesta) => {
        if (!this.respuestaValida(respuesta)) {
          this.respuesta = this.respuestaVacia(this.filtros.pagina, this.filtros.tamanoPagina);
          this.error = 'El servidor devolvió una respuesta de auditoría con formato inválido.';
          this.cdr.detectChanges();
          return;
        }

        this.respuesta = respuesta;
        this.filtros.pagina = respuesta.pagina;
        this.filtros.tamanoPagina = respuesta.tamanoPagina;
        this.actualizarCategorias(respuesta.registros);
        this.cdr.detectChanges();
      });

    this.consultar();
  }

  buscar(): void {
    this.filtros.pagina = 1;
    this.consultar();
  }

  limpiarFiltros(): void {
    this.filtros = {
      fechaDesde: null,
      fechaHasta: null,
      idUsuario: null,
      accion: '',
      entidad: null,
      exito: null,
      pagina: 1,
      tamanoPagina: this.filtros.tamanoPagina,
    };
    this.consultar();
  }

  cambiarCategoria(entidad: string | null): void {
    this.filtros.entidad = entidad;
    this.filtros.pagina = 1;
    this.consultar();
  }

  cambiarTamanoPagina(tamanoPagina: number): void {
    if (![10, 20, 50, 100].includes(tamanoPagina)) {
      return;
    }

    this.filtros.tamanoPagina = tamanoPagina;
    this.filtros.pagina = 1;
    this.consultar();
  }

  cambiarPagina(direccion: -1 | 1): void {
    const paginaSiguiente = this.filtros.pagina + direccion;
    const totalPaginas = Math.ceil(this.respuesta.total / this.filtros.tamanoPagina);

    if (paginaSiguiente < 1 || paginaSiguiente > totalPaginas) {
      return;
    }

    this.filtros.pagina = paginaSiguiente;
    this.consultar();
  }

  get puedeRetroceder(): boolean {
    return this.respuesta.pagina > 1;
  }

  get puedeAvanzar(): boolean {
    return this.respuesta.pagina * this.respuesta.tamanoPagina < this.respuesta.total;
  }

  get paginasTotales(): number {
    return Math.max(1, Math.ceil(this.respuesta.total / this.respuesta.tamanoPagina));
  }

  private consultar(): void {
    this.consultas.next({ ...this.filtros });
  }

  private actualizarCategorias(registros: AccionAuditoria[]): void {
    const entidades = registros
      .map((registro) => registro.entidad?.trim())
      .filter((entidad): entidad is string => Boolean(entidad));
    this.categoriasAuditoria = [...new Set([...this.categoriasAuditoria, ...entidades])].sort(
      (a, b) => a.localeCompare(b)
    );
  }

  private respuestaValida(respuesta: RespuestaAuditoria): boolean {
    return (
      Number.isInteger(respuesta.pagina) &&
      Number.isInteger(respuesta.tamanoPagina) &&
      Number.isFinite(respuesta.total) &&
      Array.isArray(respuesta.registros)
    );
  }

  private respuestaVacia(pagina: number, tamanoPagina: number): RespuestaAuditoria {
    return { pagina, tamanoPagina, total: 0, registros: [] };
  }

  private mensajeError(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
      return 'Ocurrió un error inesperado al consultar la auditoría.';
    }

    if (error.status === 0) {
      return 'No se pudo conectar con el servidor de auditoría.';
    }

    if (typeof error.error === 'object' && error.error !== null) {
      const cuerpo = error.error as Record<string, unknown>;
      for (const propiedad of ['message', 'mensaje', 'detail', 'title']) {
        const mensaje = cuerpo[propiedad];
        if (typeof mensaje === 'string' && mensaje.trim()) {
          return mensaje;
        }
      }
    }

    return `No se pudo consultar la auditoría (HTTP ${error.status}).`;
  }
}
