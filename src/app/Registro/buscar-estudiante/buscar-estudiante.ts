import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BuscarEstudianteItem } from '../../../Models/Registro/Estudiante/buscar-estudiante-item';
import {EstudianteService} from '../../Services/Registro/Estudiante/estudiante-service';
import { inject } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { VerEstudiante } from '../ver-estudiante/ver-estudiante';
@Component({
  selector: 'app-buscar-estudiante',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, VerEstudiante],
  templateUrl: './buscar-estudiante.html',
  styleUrl: './buscar-estudiante.scss',
})
export class BuscarEstudiante {

   private estudianteService = inject(EstudianteService);
   private cdr = inject(ChangeDetectorRef);

  filtro = '';

  estudiantes : BuscarEstudianteItem[] = [];
  estudianteSeleccionadoId: number | null = null;

  verEstudiante(idEstudiante: number): void {
    this.estudianteSeleccionadoId = idEstudiante;
  }

  cerrarDetalleEstudiante(): void {
    this.estudianteSeleccionadoId = null;
  }

  

  buscar(): void {

    const texto = this.filtro.trim();

    if (!texto) {
      this.estudiantes = [];
      return;
    }

    this.estudianteService.buscarEstudiantes(texto).subscribe({
      next: (resultado) => {
        this.estudiantes = resultado;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al buscar estudiantes:', error);
        this.estudiantes = [];
      }
    });
  }
}
