import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {PeriodoAcademicoService} from '../../Services/Admin/PeriodoAcademico/periodo-academico-service';
import {OfertaAcademicaService} from '../../Services/Admin/Ofertas/oferta-academica-service';
import {inject} from '@angular/core';
import {ChangeDetectorRef} from '@angular/core';
import {PeriodoItem} from '../../../Models/Admin/PeriodoAcademico/periodo-item';
import {OfertaItem} from '../../../Models/Admin/OfertaAcademica/oferta-item';
@Component({
  selector: 'app-asistencia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistencia.html',
  styleUrl: './asistencia.scss',
})
export class Asistencia {
  private ofertaService = inject(OfertaAcademicaService);
  private periodoService = inject(PeriodoAcademicoService);
  private cdRef = inject(ChangeDetectorRef);

  periodos : PeriodoItem[] = [];
  oferta: OfertaItem[] = [];
  cargando = false;
  error = '';


  periodoSeleccionado = '';
  ofertaSeleccionada = '';
  seccionSeleccionada = '';
  nuevoDia = '';

  confirmacionVisible = false;
  // estudiantePendiente?: EstudianteAsistencia;

  ngOnInit(): void {
    this.cargarPeriodosAcademicos();
  }

  // get ofertaActual(): string {
  //   const oferta = this.ofertasAcademicas.find((item) => String(item.id) === String(this.ofertaSeleccionada));
  //   return oferta?.nombre ?? 'Seleccione una oferta académica';
  // }

  // get seccionActual(): string {
  //   const seccion = this.seccionesAcademicas.find((item) => String(item.id) === String(this.seccionSeleccionada));
  //   return seccion?.nombre ?? 'Seleccione una sección';
  // }

  // get materiaActual(): string {
  //   const seccion = this.seccionesAcademicas.find((item) => String(item.id) === String(this.seccionSeleccionada));
  //   return seccion?.materia ?? 'Materia';
  // }

  // get maestroActual(): string {
  //   const seccion = this.seccionesAcademicas.find((item) => String(item.id) === String(this.seccionSeleccionada));
  //   return seccion?.maestro ?? 'Maestro';
  // }

  cargarPeriodosAcademicos(): void {
    this.cargando = true;
    this.error = '';

    this.periodoService.obtenerPeriodosActivos().subscribe({
       next: (periodos) => {
        this.periodos = periodos;
        this.cargando = false;
        this.cdRef.detectChanges();
      },
      error: () =>{
        this.periodos = [];
        this.cargando = false;
        this.error = 'No se pudieron cargar los periodos.';
        this.cdRef.detectChanges();

      }
      
    })
  }

  cambiarPeriodo(): void {
    this.ofertaSeleccionada = '';
    this.seccionSeleccionada = '';

    if (!this.periodoSeleccionado) {
      return;
    }

  //   // TODO: consumir API para obtener ofertas según el periodo seleccionado.
  //   this.ofertasAcademicas = [];
  // }

  // cambiarOferta(): void {
  //   this.seccionSeleccionada = '';
  //   this.seccionesAcademicas = [];
  //   this.estudiantes = [];
  //   this.diasAsistencia = [];

  //   if (!this.ofertaSeleccionada) {
  //     return;
  //   }

  //   // TODO: consumir API para obtener secciones según la oferta académica.
  //   this.seccionesAcademicas = [];
  // }

  // cambiarSeccion(): void {
  //   this.estudiantes = [];
  //   this.diasAsistencia = [];

  //   if (!this.seccionSeleccionada) {
  //     return;
  //   }

  //   // TODO: consumir API para obtener estudiantes de la sección seleccionada.
  //   this.estudiantes = [];
  // }

  // agregarDiaAsistencia(): void {
  //   if (!this.nuevoDia) {
  //     return;
  //   }

  //   const fecha = new Date(this.nuevoDia);
  //   if (Number.isNaN(fecha.getTime())) {
  //     return;
  //   }

  //   const diaExistente = this.diasAsistencia.some((dia) => dia.fecha === this.nuevoDia);
  //   if (diaExistente) {
  //     return;
  //   }

  //   const nuevoDiaRegistro: AsistenciaDia = {
  //     id: Date.now(),
  //     fecha: this.nuevoDia,
  //   };

  //   this.diasAsistencia.push(nuevoDiaRegistro);

  //   this.estudiantes.forEach((estudiante) => {
  //     if (!estudiante.asistencias) {
  //       estudiante.asistencias = {};
  //     }
  //     if (!estudiante.asistencias[this.nuevoDia]) {
  //       estudiante.asistencias[this.nuevoDia] = 'Presente';
  //     }
  //   });

  //   this.nuevoDia = '';
  // }

  // actualizarAsistencia(): void {
  //   if (!this.estudiantes.length) {
  //     return;
  //   }

  //   this.estudiantePendiente = this.estudiantes[0];
  //   this.confirmacionVisible = true;
  // }

  // confirmarCambio(aceptar: boolean): void {
  //   if (!aceptar) {
  //     this.confirmacionVisible = false;
  //     this.estudiantePendiente = undefined;
  //     return;
  //   }

  //   // TODO: consumir API para guardar la asistencia actual del estudiante.
  //   console.log('Actualizar asistencia del estudiante:', this.estudiantePendiente);
  //   this.confirmacionVisible = false;
  //   this.estudiantePendiente = undefined;
  // }
}
}
