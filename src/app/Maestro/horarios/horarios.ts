import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';

import { HorarioDocente } from '../../../Models/Maestro/horario-docente';
import { AuthService } from '../../Core/Services/auth-service';
import { HorarioDocenteService } from '../../Services/Maestro/Horario/horario-docente-service';

@Component({
  selector: 'app-horarios',
  standalone: true,
  templateUrl: './horarios.html',
  styleUrl: './horarios.scss',
})
export class Horarios implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly horarioService = inject(HorarioDocenteService);
  private readonly cdRef = inject(ChangeDetectorRef);

  horarios: HorarioDocente[] = [];
  cargando = false;
  error = '';

  ngOnInit(): void {
    if (!this.authService.estasAutenticado()) {
      this.error = 'Inicia sesión para consultar tus horarios.';
      return;
    }

    this.cargando = true;
    this.horarioService.obtenerHorariosMaestro().subscribe({
      next: (horarios) => {
        this.horarios = horarios;
        this.cargando = false;
        this.cdRef.detectChanges();
      },
      error: (error: unknown) => {
        console.error('Error al cargar los horarios del maestro:', error);
        this.horarios = [];
        this.cargando = false;
        this.error = 'No se pudieron cargar los horarios.';
        this.cdRef.detectChanges();
      },
    });
  }
}
