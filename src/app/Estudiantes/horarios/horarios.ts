import { Component } from '@angular/core';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';
import { ChangeDetectorRef, inject } from '@angular/core';
import { HorarioService } from '../../Services/Estudiantes/horario-service';
import { HorarioItem } from '../../../Models/Estudiantes/horario-item';
@Component({
  selector: 'app-horarios',
  imports: [],
  templateUrl: './horarios.html',
  styleUrl: './horarios.scss',
})
export class Horarios {

  private horarioService = inject(HorarioService);
  private cdRef = inject(ChangeDetectorRef);
  

  horarios: HorarioItem[] = [];
  cargando = false;
  error = '';

  ngOnInit(): void {
    this.HorarioEstudiante();
  }

  HorarioEstudiante(): void{
     this.cargando = true;
    this.error = '';

    this.horarioService.MateriasSeleccionadas().subscribe({
      next: (horarios) => {
        this.horarios = horarios;
            console.log('Horario de clases:', this.horarios);

        this.cargando = false;
        this.cdRef.detectChanges();
      },
       error: () => {
        this.horarios = [];
        this.cargando = false;
        this.error = 'No se pudo cargar el horario de clases.';
        this.cdRef.detectChanges();
      },
    });
  }



}
