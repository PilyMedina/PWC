import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BuscarEstudianteItem } from '../../../Models/Registro/Estudiante/buscar-estudiante-item';
import {EstudianteService} from '../../Services/Registro/Estudiante/estudiante-service';
import { inject } from '@angular/core';
@Component({
  selector: 'app-buscar-estudiante',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscar-estudiante.html',
  styleUrl: './buscar-estudiante.scss',
})
export class BuscarEstudiante {

   private estudianteService = inject(EstudianteService);

  filtro = '';

  estudiantes : BuscarEstudianteItem[] = [];

  

  buscar(): void {

    const texto = this.filtro.trim();

    if (!texto) {
      this.estudiantes = [];
      return;
    }

    this.estudianteService.buscarEstudiantes(texto).subscribe({
      next: (resultado) => {
        this.estudiantes = resultado;
      },
      error: (error) => {
        console.error('Error al buscar estudiantes:', error);
        this.estudiantes = [];
      }
    });
  }
}
