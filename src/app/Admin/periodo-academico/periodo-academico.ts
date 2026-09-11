import { CommonModule } from '@angular/common';
import{OfertaAcademica } from '../oferta-academica/oferta-academica';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PeriodoAcademicoService } from '../../Services/Admin/PeriodoAcademico/periodo-academico-service';
import { PeriodoForm } from '../../../Models/Admin/PeriodoAcademico/periodo-form';

@Component({
  selector: 'app-periodo-academico',
  standalone: true,
  imports: [CommonModule, FormsModule, OfertaAcademica],
  templateUrl: './periodo-academico.html',
  styleUrl: './periodo-academico.scss',
})
export class PeriodoAcademico {
  private periodoAcademicoService = inject(PeriodoAcademicoService);
  private cdRef = inject(ChangeDetectorRef);

  estados = [
  { idEstadoPeriodo: 1, nombre: 'Activo' },
  { idEstadoPeriodo: 2, nombre: 'Inactivo' },
  { idEstadoPeriodo: 3, nombre: 'Finalizado' }
];
  guardando = false;
  modalVisible = false;
  mensajeError = '';
  mensajeExito = '';

  formPeriodo: PeriodoForm = {
    nombre: '',
    Fecha_inicio: '',
    Fecha_fin: '',
    IdEstadoPeriodo: 1,
  };

  guardarPeriodo(): void {
    this.mensajeError = '';
    this.mensajeExito = '';

    if (!this.formularioValido) {
      this.mostrarError('Completa todos los campos del periodo academico.');
      return;
    }

    this.guardando = true;
    const periodo: PeriodoForm = {
      ...this.formPeriodo,
      nombre: this.formPeriodo.nombre.trim(),
    };

    this.periodoAcademicoService.crearPeriodo(periodo).subscribe({
      next: () => {
        this.mensajeExito = 'El periodo academico se guardo correctamente.';
        this.mensajeError = '';
        this.modalVisible = true;
        this.formPeriodo = this.formularioInicial();
        this.guardando = false;
        this.cdRef.detectChanges();
      },
      error: (error) => {
        const mensaje = error?.error?.message || error?.error?.mensaje || 'No se pudo guardar el periodo academico. Verifica que el nombre no este repetido.';
        this.mostrarError(mensaje);
        this.guardando = false;
        this.cdRef.detectChanges();
      },
    });
  }

  get formularioValido(): boolean {
    return Boolean(
      this.formPeriodo.nombre.trim() &&
      this.formPeriodo.Fecha_inicio &&
      this.formPeriodo.Fecha_fin &&
      this.formPeriodo.IdEstadoPeriodo,
    );
  }

  cerrarModal(): void {
    this.modalVisible = false;
    this.mensajeError = '';
    this.mensajeExito = '';
  }

  private mostrarError(mensaje: string): void {
    this.mensajeError = mensaje;
    this.mensajeExito = '';
    this.modalVisible = true;
  }

  private formularioInicial(): PeriodoForm {
    return {
      nombre: '',
      Fecha_inicio: '',
      Fecha_fin: '',
      IdEstadoPeriodo: 1,
    };
  }
}
