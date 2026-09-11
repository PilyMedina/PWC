import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AulaService } from '../../Services/Admin/Aula/aula-service';
import { AulaForm } from '../../../Models/Admin/Aula/aula-form';
import { AulaItem } from '../../../Models/Admin/Aula/aula-item';

@Component({
  selector: 'app-aula',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './aula.html',
  styleUrl: './aula.scss',
})
export class Aula {
  private aulaService = inject(AulaService);
  private cdr = inject(ChangeDetectorRef);

  errorVisible = false;
  mensajeError = '';
  exitoVisible = false;
  mensajeExito = '';
  aulas: AulaForm[] = [];
  modalEdicionVisible = false;
  aulaEnEdicion: AulaItem | null = null;

  formAula: AulaForm = {
    nombre: '',
    capacidad: 0,
    estado: 'Disponible',
  };

  ngOnInit(): void {
    this.cargarAulas();
  }

  cargarAulas(): void {
  this.aulaService.obtenerAulas().subscribe({
    next: (response) => {
      console.log('RESPUESTA:', response);
      console.log('ES ARRAY:', Array.isArray(response.data));
      console.log('LENGTH:', response.data.length);

      this.aulas = [...response.data];
      this.cdr.detectChanges();
      console.log('AULAS EN COMPONENTE:', this.aulas);
    },
    error: (error) => {
      console.error('Error al cargar aulas:', error);
    }
  });
}


  get nombreDuplicado(): boolean {
    const nombre = this.formAula.nombre.trim().toLowerCase();

    if (!nombre) {
      return false;
    }

    return this.aulas.some(
      (aula) => aula.nombre.trim().toLowerCase() === nombre,
    );
  }

  get nombreValido(): boolean {
    const nombre = this.formAula.nombre.trim();

    return nombre.length >= 3 && !this.nombreDuplicado;
  }

  get formularioValido(): boolean {
    return this.nombreValido && Number(this.formAula.capacidad) > 0;
  }

  guardarAula(): void {
    if (!this.formularioValido) {
      this.mensajeError = this.nombreDuplicado
        ? 'El nombre del aula ya existe. Ingresa otro nombre.'
        : 'Completa todos los datos del aula correctamente.';
      this.errorVisible = true;
      this.exitoVisible = false;
      this.mensajeExito = '';
      this.cdr.detectChanges();
      return;
    }

    const aulaParaGuardar: AulaForm = {
      nombre: this.formAula.nombre.trim(),
      capacidad: Number(this.formAula.capacidad),
      estado: this.formAula.estado,
    };

    this.aulaService.crearAula(aulaParaGuardar).subscribe({
      next: (respuesta) => {
        this.mensajeExito =  'El aula se guardó correctamente.';
        this.exitoVisible = true;
        this.errorVisible = false;
        this.mensajeError = '';

        this.cargarAulas();
        this.limpiarFormulario();
        this.cdr.detectChanges();
      },
      error: (error) => {
        const mensaje = error?.error?.message || 'No se pudo guardar el aula.';

        this.mensajeError = mensaje;
        this.errorVisible = true;
        this.exitoVisible = false;
        this.mensajeExito = '';
        this.cdr.detectChanges();
      },
    });
  }
  editarAula(aula: AulaForm): void {
    if (aula.id === undefined) {
      this.mensajeError = 'No se puede editar un aula sin identificador.';
      this.errorVisible = true;
      this.exitoVisible = false;
      this.mensajeExito = '';
      return;
    }

    this.aulaEnEdicion = {
      id: aula.id,
      nombre: aula.nombre,
      capacidad: aula.capacidad,
      estado: aula.estado,
    };
    this.modalEdicionVisible = true;
  }

  cerrarModalEdicion(): void {
    this.modalEdicionVisible = false;
    this.aulaEnEdicion = null;
  }

  guardarCambiosAula(): void {
    if (!this.aulaEnEdicion) {
      return;
    }

    const aulaParaActualizar: AulaItem = {
      ...this.aulaEnEdicion,
      nombre: this.aulaEnEdicion.nombre.trim(),
      capacidad: Number(this.aulaEnEdicion.capacidad),
    };

    if (aulaParaActualizar.nombre.length < 3 || aulaParaActualizar.capacidad <= 0) {
      this.mostrarError('Completa todos los datos del aula correctamente.');
      return;
    }

    const nombreDuplicado = this.aulas.some(
      (aula) => aula.id !== aulaParaActualizar.id
        && aula.nombre.trim().toLowerCase() === aulaParaActualizar.nombre.toLowerCase(),
    );

    if (nombreDuplicado) {
      this.mostrarError('El nombre del aula ya existe. Ingresa otro nombre.');
      return;
    }

    this.aulaService.actualizarAula(aulaParaActualizar).subscribe({
      next: (aulaActualizada) => {
        this.aulas = this.aulas.map((aula) => (
          aula.id === aulaActualizada.id ? aulaActualizada : aula
        ));
        this.cerrarModalEdicion();
        this.mensajeExito = 'El aula se actualizó correctamente.';
        this.exitoVisible = true;
        this.errorVisible = false;
        this.mensajeError = '';
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.mostrarError(error?.error?.message || 'No se pudo actualizar el aula.');
      },
    });
  }

  private mostrarError(mensaje: string): void {
    this.mensajeError = mensaje;
    this.errorVisible = true;
    this.exitoVisible = false;
    this.mensajeExito = '';
    this.cdr.detectChanges();
  }

  limpiarFormulario(): void {
    this.formAula = {
      nombre: '',
      capacidad: 0,
      estado: 'Disponible',
    };
  }
}