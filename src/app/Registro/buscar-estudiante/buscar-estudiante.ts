import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BuscarEstudianteItem } from '../../../Models/Registro/Estudiante/buscar-estudiante-item';
import { EstudianteService } from '../../Services/Registro/Estudiante/estudiante-service';
import { VerEstudiante } from '../ver-estudiante/ver-estudiante';

@Component({
  selector: 'app-buscar-estudiante',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, VerEstudiante],
  templateUrl: './buscar-estudiante.html',
  styleUrl: './buscar-estudiante.scss',
})
export class BuscarEstudiante implements OnInit {
  private readonly estudianteService = inject(EstudianteService);
  private readonly cdr = inject(ChangeDetectorRef);

  filtro = '';
  filtroAplicado = '';
  estudiantes: BuscarEstudianteItem[] = [];
  estudianteSeleccionadoId: number | null = null;
  cargandoEstudiantes = false;
  errorEstudiantes = '';
  busquedaRealizada = false;

  ngOnInit(): void {
    this.cargarEstudiantes();
  }

  get estudiantesFiltrados(): BuscarEstudianteItem[] {
    const termino = this.filtroAplicado.trim().toLowerCase();
    if (!termino) {
      return [];
    }

    return this.estudiantes.filter((estudiante) =>
      `${estudiante.matricula} ${estudiante.nombre} ${estudiante.apellido} ${estudiante.cedula}`
        .toLowerCase()
        .includes(termino)
    );
  }

  verEstudiante(idEstudiante: number): void {
    this.estudianteSeleccionadoId = idEstudiante;
  }

  cerrarDetalleEstudiante(): void {
    this.estudianteSeleccionadoId = null;
  }

  buscar(): void {
    this.filtroAplicado = this.filtro.trim();
    this.busquedaRealizada = Boolean(this.filtroAplicado);
  }

  cargarEstudiantes(): void {
    this.cargandoEstudiantes = true;
    this.errorEstudiantes = '';

    this.estudianteService.obtenerTodosLosEstudiantes().subscribe({
      next: (resultado) => {
      if (!Array.isArray(resultado)) {
        this.estudiantes = [];
        this.errorEstudiantes = 'La respuesta de estudiantes no tiene un formato válido.';
      } else {
        this.estudiantes = resultado;
      }
      this.cargandoEstudiantes = false;
      this.cdr.detectChanges();
      },
      error: (error: unknown) => {
      console.error('Error al cargar estudiantes:', error);
      this.estudiantes = [];
      this.cargandoEstudiantes = false;
      this.errorEstudiantes = 'No se pudieron cargar los estudiantes.';
        this.cdr.detectChanges();
      },
    });
  }
}
