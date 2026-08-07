import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AulaService } from '../../Services/Admin/Aula/aula-service';
import { AulaItem } from '../../../Models/Admin/Aula/aula-item';
import { AulaForm } from '../../../Models/Admin/Aula/aula-form';

@Component({
  selector: 'app-aula',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './aula.html',
  styleUrl: './aula.scss',
})
export class Aula implements OnInit {

  private aulaService = inject(AulaService);

  aulas: AulaItem[] = [];

  formAula: AulaForm = {
    nombre: '',
    capacidad: 0,
    estado: 'Disponible'
  };

  modoEdicion = false;

  ngOnInit(): void {
    this.cargarAulas();
  }

  cargarAulas(): void {
    this.aulaService.obtenerAulas().subscribe({
      next: (data) => {
        this.aulas = data;
      },
      error: (err) => {
        console.error('Error al obtener aulas:', err);
      }
    });
  }
  buscarAula(id: number): void {
  this.aulaService.obtenerAulaPorId(id).subscribe({
    next: (aula) => {
      this.formAula = {
        id: aula.id,
        nombre: aula.nombre,
        capacidad: aula.capacidad,
        estado: aula.estado
      };
    },
    error: (err) => {
      console.error('No se encontró el aula', err);
    }
  });
}

  guardarAula(): void {

    if (!this.formAula.nombre.trim() || this.formAula.capacidad <= 0) {
      return;
    }

    if (this.modoEdicion && this.formAula.id !== undefined) {

      this.aulaService.actualizarAula(
        this.formAula.id,
        this.formAula
      ).subscribe({
        next: () => {
          this.cargarAulas();
          this.limpiarFormulario();
        },
        error: (err) => {
          console.error('Error al actualizar aula:', err);
        }
      });

    } else {

      this.aulaService.crearAula(this.formAula)
      .subscribe({
        next: () => {
          this.cargarAulas();
          this.limpiarFormulario();
        },
        error: (err) => {
          console.error('Error al crear aula:', err);
        }
      });

    }
  }

  seleccionarAula(aula: AulaItem): void {

    this.formAula = {
      id: aula.id,
      nombre: aula.nombre,
      capacidad: aula.capacidad,
      estado: aula.estado
    };

    this.modoEdicion = true;
  }

  eliminarSeleccionada(): void {

    if (this.formAula.id === undefined) {
      return;
    }

    this.aulaService.eliminarAula(this.formAula.id)
    .subscribe({
      next: () => {
        this.cargarAulas();
        this.limpiarFormulario();
      },
      error: (err) => {
        console.error('Error al eliminar aula:', err);
      }
    });

  }

  limpiarFormulario(): void {

    this.formAula = {
      nombre: '',
      capacidad: 0,
      estado: 'Disponible'
    };

    this.modoEdicion = false;
  }

}