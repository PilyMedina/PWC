import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstudianteService } from '../../Services/Registro/Estudiante/estudiante-service';
import { EstudianteForm } from '../../../Models/Registro/Estudiante/estudiante-form';

@Component({
  selector: 'app-ver-estudiante',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ver-estudiante.html',
  styleUrl: './ver-estudiante.scss',
})
export class VerEstudiante implements OnInit {
  @Input({ required: true }) idEstudiante!: number;
  @Output() cerrar = new EventEmitter<void>();

  private estudianteService = inject(EstudianteService);
  private cdr = inject(ChangeDetectorRef);

  estudiante: EstudianteForm | null = null;
  cargando = true;
  mensajeError = '';

  ngOnInit(): void {
    this.estudianteService.obtenerEstudiantePorId(this.idEstudiante).subscribe({
      next: (estudiante) => {
        this.estudiante = estudiante;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar el estudiante:', error);
        this.mensajeError = 'No se pudo cargar la información del estudiante.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  cerrarModal(): void {
    this.cerrar.emit();
  }
}
