import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-periodo-academico',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './periodo-academico.html',
  styleUrl: './periodo-academico.scss',
})
export class PeriodoAcademico {
  estados = ['Activo', 'Inactivo', 'Finalizado'];

  periodosAcademicos = [
    { id: 1, nombre: '2026-1', fechaInicio: '2026-02-01', fechaFin: '2026-06-30', estado: 'Activo' },
    { id: 2, nombre: '2026-2', fechaInicio: '2026-08-05', fechaFin: '2026-12-21', estado: 'Inactivo' },
  ];

  formPeriodo = {
    nombre: '',
    fechaInicio: '',
    fechaFin: '',
    estado: 'Activo',
  };

  oferta = {
    periodoId: null as number | null,
    estado: 'Activo',
  };

  ultimoGuardadoOferta = '';

  guardarPeriodo(): void {
    if (!this.formPeriodo.nombre.trim() || !this.formPeriodo.fechaInicio || !this.formPeriodo.fechaFin) {
      return;
    }

    const siguienteId = this.periodosAcademicos.length + 1;
    this.periodosAcademicos = [
      ...this.periodosAcademicos,
      {
        id: siguienteId,
        nombre: this.formPeriodo.nombre.trim(),
        fechaInicio: this.formPeriodo.fechaInicio,
        fechaFin: this.formPeriodo.fechaFin,
        estado: this.formPeriodo.estado,
      },
    ];

    this.limpiarPeriodo();
  }

  limpiarPeriodo(): void {
    this.formPeriodo = {
      nombre: '',
      fechaInicio: '',
      fechaFin: '',
      estado: 'Activo',
    };
  }

  guardarOferta(): void {
    const periodo = this.periodosAcademicos.find((p) => p.id === this.oferta.periodoId);
    if (!periodo) {
      return;
    }

    this.ultimoGuardadoOferta = `Oferta para ${periodo.nombre} definida como ${this.oferta.estado}.`;
    this.limpiarOferta();
  }

  limpiarOferta(): void {
    this.oferta = {
      periodoId: null,
      estado: 'Activo',
    };
  }
}
