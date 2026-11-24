import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { EMPTY, Subject, catchError, switchMap } from 'rxjs';
import { OfertaItem } from '../../../Models/Admin/OfertaAcademica/oferta-item';
import { PeriodoItem } from '../../../Models/Admin/PeriodoAcademico/periodo-item';
import { SeccionOcupacion } from '../../../Models/Registro/Seccion_Signal/seccion-ocupacion';
import { PeriodoAcademicoService } from '../../Services/Admin/PeriodoAcademico/periodo-academico-service';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';
import { SeccionOcupacionHubService } from '../../Services/Registro/Seccion_Signal/seccion-ocupacion-hub-service';
import { SeccionOcupacionService } from '../../Services/Registro/Seccion_Signal/seccion-ocupacion-service';

@Component({
  selector: 'app-inscripcion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.scss',
})
export class Inscripcion implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly periodoService = inject(PeriodoAcademicoService);
  private readonly ofertaService = inject(OfertaAcademicaService);
  private readonly ocupacionService = inject(SeccionOcupacionService);
  private readonly hubService = inject(SeccionOcupacionHubService);
  private readonly solicitudesOcupacion = new Subject<number | null>();
  private readonly solicitudesOfertas = new Subject<number | null>();

  periodos: PeriodoItem[] = [];
  ofertas: OfertaItem[] = [];
  ocupacion: SeccionOcupacion[] = [];
  periodoSeleccionado: number | null = null;
  ofertaSeleccionada: number | null = null;
  cargandoPeriodos = false;
  cargandoOfertas = false;
  cargandoOcupacion = false;
  error = '';
  errorSignalR = '';
  private seleccionManual = false;

  ngOnInit(): void {
    this.solicitudesOcupacion
      .pipe(
        switchMap((idOferta) => {
          if (idOferta === null) {
            return EMPTY;
          }

          return this.ocupacionService.obtenerOcupacion(idOferta).pipe(
            catchError((error: unknown) => {
              console.error('Error al consultar la ocupación de la oferta:', error);
              this.ocupacion = [];
              this.cargandoOcupacion = false;
              this.error = 'No se pudo cargar la ocupación de las secciones.';
              return EMPTY;
            })
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((ocupacion) => {
        this.ocupacion = ocupacion;
        this.cargandoOcupacion = false;
        this.error = '';
      });

    this.solicitudesOfertas
      .pipe(
        switchMap((idPeriodo) => {
          if (idPeriodo === null) {
            return EMPTY;
          }

          return this.ofertaService.obtenerPorPeriodo(idPeriodo).pipe(
            catchError((error: HttpErrorResponse) => {
              console.error('Error al cargar las ofertas del período:', error);
              this.ofertas = [];
              this.cargandoOfertas = false;
              this.error = 'No se pudieron cargar las ofertas del período.';
              return EMPTY;
            })
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((respuesta) => {
        this.ofertas = Array.isArray(respuesta) ? respuesta : respuesta.data;
        this.cargandoOfertas = false;

        const ofertaInicial = this.ofertas.find(
          (oferta) => oferta.idOferta === this.ofertaSeleccionada
        );
        if (ofertaInicial && this.ofertaSeleccionada === null) {
          this.ofertaSeleccionada = ofertaInicial.idOferta;
          this.consultarOcupacion(ofertaInicial.idOferta);
        }
      });

    this.hubService.ocupacionActualizada$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((idOferta) => {
        if (idOferta === this.ofertaSeleccionada) {
          this.consultarOcupacion(idOferta);
        }
      });

    this.hubService.conectar().catch((error: unknown) => {
      console.error('No fue posible conectar con SignalR:', error);
      this.errorSignalR = 'No se pudo establecer la conexión en tiempo real.';
    });

    this.cargarPeriodos();
    this.cargarOfertaActiva();

    this.destroyRef.onDestroy(() => {
      this.hubService.desconectar().catch((error: unknown) => {
        console.error('Error al cerrar la conexión SignalR:', error);
      });
    });
  }

  cambiarPeriodo(idPeriodo: number | null): void {
    this.seleccionManual = true;
    this.periodoSeleccionado = idPeriodo;
    this.ofertaSeleccionada = null;
    this.ofertas = [];
    this.ocupacion = [];
    this.error = '';
    this.cargandoOcupacion = false;
    this.solicitudesOcupacion.next(null);
    this.solicitudesOfertas.next(null);
    this.cargandoOfertas = false;

    if (idPeriodo === null) {
      this.cargandoOfertas = false;
      return;
    }

    this.cargarOfertas(idPeriodo);
  }

  cambiarOferta(idOferta: number | null): void {
    this.seleccionManual = true;
    this.ofertaSeleccionada = idOferta;
    this.ocupacion = [];
    this.error = '';

    if (idOferta !== null) {
      this.consultarOcupacion(idOferta);
    } else {
      this.cargandoOcupacion = false;
      this.solicitudesOcupacion.next(null);
    }
  }

  private cargarPeriodos(): void {
    this.cargandoPeriodos = true;
    this.periodoService.obtenerPeriodos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (periodos) => {
          this.periodos = periodos;
          this.cargandoPeriodos = false;
        },
        error: (error: HttpErrorResponse) => {
          console.error('Error al cargar los períodos académicos:', error);
          this.cargandoPeriodos = false;
          this.error = 'No se pudieron cargar los períodos académicos.';
        },
      });
  }

  private cargarOfertaActiva(): void {
    this.ofertaService.obtenerOfertaActiva()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (oferta) => {
          if (this.seleccionManual) {
            return;
          }
          if (!oferta?.activa) {
            return;
          }

          this.periodoSeleccionado = oferta.idPeriodo;
          this.ofertaSeleccionada = oferta.idOferta;
          this.consultarOcupacion(oferta.idOferta);
          this.cargarOfertas(oferta.idPeriodo, oferta.idOferta);
        },
        error: (error: HttpErrorResponse) => {
          if (error.status !== 404) {
            console.error('Error al consultar la oferta académica activa:', error);
            this.error = 'No se pudo consultar la oferta académica activa.';
          }
        },
      });
  }

  private cargarOfertas(idPeriodo: number, idOfertaInicial?: number): void {
    this.cargandoOfertas = true;
    if (idOfertaInicial !== undefined) {
      this.ofertaSeleccionada = idOfertaInicial;
    }
    this.solicitudesOfertas.next(idPeriodo);
  }

  private consultarOcupacion(idOferta: number): void {
    this.error = '';
    this.cargandoOcupacion = true;
    this.solicitudesOcupacion.next(idOferta);
  }
}
