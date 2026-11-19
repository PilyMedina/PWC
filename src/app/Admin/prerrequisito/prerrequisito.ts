
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PrerrequisitoService } from '../../Services/Admin/Prerrequisitos/prerrequisito-service';
import { MateriaService } from '../../Services/Admin/Materia/materia-service';

import { MateriaItem } from '../../../Models/Admin/Materia/materia-item';
import { PrerrequisitoForm } from '../../../Models/Admin/Prerrequisito/prerrequisito-form';

import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-prerrequisito',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prerrequisito.html',
  styleUrl: './prerrequisito.scss',
})
export class Prerrequisito implements OnInit {

  private materiaService = inject(MateriaService);
  private prerrequisitoService = inject(PrerrequisitoService);

  materias: MateriaItem[] = [];

  // ID de la materia principal
  materiaSeleccionada: number | null = null;

  // IDs de las materias elegidas como prerrequisitos
  prerrequisitos: number[] = [];

  cargando = false;
  guardando = false;
  mensaje = '';
  error = '';

  ngOnInit(): void {
    this.cargarMaterias();
  }

  cargarMaterias(): void {
    this.cargando = true;

    this.materiaService.obtenerMaterias().subscribe({
      next: (respuesta: MateriaItem[]) => {
        this.materias = respuesta;
        this.cargando = false;

        console.log('Materias:', this.materias);
      },
      error: (err) => {
        console.error('Error al cargar materias:', err);
        this.error = 'No se pudieron cargar las materias.';
        this.cargando = false;
      }
    });
  }

  seleccionarMateria(idMateria: number): void {
    if (this.materiaSeleccionada === idMateria) {
      return;
    }

    this.materiaSeleccionada = idMateria;

    // Al cambiar la principal, limpiamos los prerrequisitos previos.
    this.prerrequisitos = [];

    this.mensaje = '';
    this.error = '';

    console.log('ID materia principal:', this.materiaSeleccionada);
  }

  togglePrerrequisito(idMateria: number): void {
    // No permitir seleccionar la materia principal como requisito.
    if (
      this.materiaSeleccionada === null ||
      idMateria === this.materiaSeleccionada
    ) {
      return;
    }

    if (this.prerrequisitos.includes(idMateria)) {
      this.prerrequisitos = this.prerrequisitos.filter(
        id => id !== idMateria
      );
    } else {
      this.prerrequisitos = [...this.prerrequisitos, idMateria];
    }

    console.log('IDs de prerrequisitos:', this.prerrequisitos);
  }

  esPrerrequisito(idMateria: number): boolean {
    return this.prerrequisitos.includes(idMateria);
  }

  guardarPrerrequisitos(): void {
    this.mensaje = '';
    this.error = '';

    if (this.materiaSeleccionada === null) {
      this.error = 'Selecciona una materia principal.';
      return;
    }

    if (this.prerrequisitos.length === 0) {
      this.error = 'Selecciona al menos un prerrequisito.';
      return;
    }

    if (this.prerrequisitos.includes(this.materiaSeleccionada)) {
      this.error = 'Una materia no puede ser su propio prerrequisito.';
      return;
    }

    const relaciones: PrerrequisitoForm[] = this.prerrequisitos.map(
      (idMateriaRequerida) => ({
        idMateria: this.materiaSeleccionada!,
        idMateriaRequerida: idMateriaRequerida
      })
    );

    console.log('Relaciones que se enviarán:', relaciones);

    this.guardando = true;

    forkJoin(
      relaciones.map(relacion =>
        this.prerrequisitoService.guardarPrerrequisito(relacion)
      )
    ).subscribe({
      next: (respuestas) => {
        console.log('Prerrequisitos guardados:', respuestas);

        this.mensaje = 'Prerrequisitos guardados correctamente.';
        this.prerrequisitos = [];
        this.guardando = false;
      },
      error: (err) => {
        console.error('Error al guardar prerrequisitos:', err);

        this.error =
          err?.error?.message ??
          err?.error?.title ??
          'No se pudieron guardar los prerrequisitos.';

        this.guardando = false;
      }
    });
  }
}
