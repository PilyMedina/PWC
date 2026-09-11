import { Component  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';
import { PeriodoAcademicoService } from '../../Services/Admin/PeriodoAcademico/periodo-academico-service';
import { PeriodoItem } from '../../../Models/Admin/PeriodoAcademico/periodo-item';
import { OfertaForm } from '../../../Models/Admin/OfertaAcademica/oferta-form';
import {inject} from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-oferta-academica',
  imports: [CommonModule, FormsModule],
  templateUrl: './oferta-academica.html',
  styleUrl: './oferta-academica.scss',
})
export class OfertaAcademica {
  private ofertaAcademicaService = inject(OfertaAcademicaService);
  private periodoAcademicoService = inject(PeriodoAcademicoService);
  private cdRef = inject(ChangeDetectorRef);

  periodos: PeriodoItem[] = [];

  idPeriodoSeleccionado: number | null = null;
  activa: boolean | null = null;

  cargandoPeriodos = false;
  guardando = false;

  mensajeExito = '';
  mensajeError = '';

  ngOnInit(): void {
    this.cargarPeriodos();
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
        this.mensajeError = 'No se pudieron cargar los períodos académicos.';

        this.cdRef.detectChanges();
      }
    });
  }
   guardar(): void {

    this.mensajeExito = '';
    this.mensajeError = '';

    if (this.idPeriodoSeleccionado === null) {
      this.mensajeError = 'Debe seleccionar un período académico.';
      return;
    }

    if (this.activa === null) {
      this.mensajeError = 'Debe seleccionar si la oferta está activa.';
      return;
    }

    const oferta: OfertaForm = {
      IdPeriodo: this.idPeriodoSeleccionado,
      Activa: this.activa
    };
 this.guardando = true;

    this.ofertaAcademicaService.crearOferta(oferta).subscribe({
      next: (respuesta) => {
        console.log('Oferta académica creada:', respuesta);

        this.mensajeExito = 'La oferta académica se creó correctamente.';
        this.guardando = false;

        this.idPeriodoSeleccionado = null;
        this.activa = null;

        this.cdRef.detectChanges();
      },
  error: (error) => {
        console.error('Error al crear la oferta académica:', error);

        this.mensajeError =
          error?.error?.message ||
          'No se pudo crear la oferta académica.';

        this.guardando = false;

        this.cdRef.detectChanges();
      }
    });
  }
}