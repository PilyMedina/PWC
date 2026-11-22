
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, HostListener, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

import { MateriaItem } from '../../../Models/Admin/Materia/materia-item';
import { PensumItem } from '../../../Models/Admin/Pensum/pensum-item';
import { PensumMateriaItem } from '../../../Models/Admin/PensumMateria/pensum-materia-item';

import { MateriaService } from '../../Services/Admin/Materia/materia-service';
import { PensumMateriaService } from '../../Services/Admin/PensumMateria/pensum-materia-service';
import { PensumService } from '../../Services/Admin/Pensum/pensum-service';

@Component({
  selector: 'app-pensum-materia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pensum-materia.html',
  styleUrl: './pensum-materia.scss',
})
export class PensumMateria implements OnInit {

  private readonly materiaService = inject(MateriaService);
  private readonly pensumService = inject(PensumService);
  private readonly pensumMateriaService = inject(PensumMateriaService);
  private readonly cdr = inject(ChangeDetectorRef);

  materias: MateriaItem[] = [];
  pensums: PensumItem[] = [];

  materiaSeleccionada: number | null = null;
  pensumSeleccionado: number | null = null;

  cargandoOpciones = false;
  guardando = false;

  mensajeError = '';
  mensajeExito = '';

  ngOnInit(): void {
    this.cargarOpciones();
  }

  cargarOpciones(): void {
    this.cargandoOpciones = true;
    this.mensajeError = '';

    forkJoin({
      materias: this.materiaService.obtenerMaterias(),
      pensums: this.pensumService.obtenerPensums(),
    }).subscribe({
      next: ({ materias, pensums }) => {

        this.materias = materias ?? [];
        this.pensums = pensums ?? [];

        console.log('Materias recibidas:', this.materias);
        console.log('Pensums recibidos:', this.pensums);

        this.cargandoOpciones = false;

        // Actualiza la vista después de recibir los datos.
        this.cdr.detectChanges();
      },

      error: (error: HttpErrorResponse) => {
        console.error('Error al cargar materias y pensums:', error);

        this.mensajeError =
          'No se pudieron cargar las materias y los pensums.';

        this.cargandoOpciones = false;
        this.cdr.detectChanges();
      },
    });
  }

  guardarRelacion(): void {
    if (
      this.materiaSeleccionada === null ||
      this.pensumSeleccionado === null ||
      this.guardando
    ) {
      return;
    }

    this.mensajeError = '';
    this.mensajeExito = '';
    this.guardando = true;

    const relacion: PensumMateriaItem = {
      idMateria: this.materiaSeleccionada,
      idPensum: this.pensumSeleccionado,
    };

    this.pensumMateriaService.agregarMateria(relacion).subscribe({
      next: () => {
        this.mensajeExito =
          'La materia se vinculó al pensum correctamente.';

        this.materiaSeleccionada = null;
        this.pensumSeleccionado = null;
        this.guardando = false;

        this.cdr.detectChanges();
      },

      error: (error: HttpErrorResponse) => {
        console.error(
          'Error al vincular la materia con el pensum:',
          error
        );

        this.mensajeError =
          error.error?.message ??
          error.error?.title ??
          'No se pudo vincular la materia con el pensum.';

        this.guardando = false;
        this.cdr.detectChanges();
      },
    });
  }

  limpiarFormulario(): void {
    this.materiaSeleccionada = null;
    this.pensumSeleccionado = null;
    this.mensajeError = '';
    this.mensajeExito = '';
  }

  @HostListener('document:keydown.escape')
  cerrarModal(): void {
    this.mensajeError = '';
    this.mensajeExito = '';
  }
}
