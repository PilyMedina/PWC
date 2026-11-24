import { Component, OnInit } from '@angular/core';
import { PensumMateriaItem } from '../../../Models/Estudiantes/pensum-materia-item';
import { PensumMateriaService } from '../../Services/Estudiantes/pensum-materia-service';
import { ChangeDetectorRef } from '@angular/core';
import { CalificacionesItem } from '../../../Models/Registro/Calificaciones/calificaciones-item';
import { NotaHistoricaItem } from '../../../Models/Registro/Nota_Historica/nota-historica-item';
import { CalificacionesService } from '../../Services/Registro/Calificaciones/calificaciones-service';
import { NotaHistoricaService } from '../../Services/Registro/Nota_Historica/nota-historica-service';
import { CalificacionItem } from '../../../Models/Estudiantes/calificacion-item';
import { inject } from '@angular/core';
import { Departamento } from '../../Services/Generales/departamento';
import { DepartamentoItem } from '../../../Models/Generales/departamento-item';
@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
 private calificacionesService = inject(CalificacionesService);
  private departamentoService = inject(Departamento);
  private cdRef = inject(ChangeDetectorRef);
  private departamentos: DepartamentoItem[] = [];
  private idDepartamentoEstudiante: number | null = null;
  private departamentosCargados = false;
  private calificacionesCargadas = false;
  departamentoEstudiante = 'Cargando departamento...';
  materias: PensumMateriaItem[] = [];
  calificacion: CalificacionesItem[] = [];
  cargando = true;
  error = '';

  constructor(private pensumMateriaService: PensumMateriaService
  ) {}

  
  ngOnInit(): void {
      this.CalificacionesEstudiantes();
    this.departamentoService.ObtenerDepartamentos().subscribe({
      next: (departamentos) => {
        this.departamentos = departamentos;
        this.departamentosCargados = true;
        this.actualizarDepartamentoEstudiante();
        this.cdRef.detectChanges();
      },
      error: (error: unknown) => {
        console.error('Error obteniendo departamentos:', error);
        this.departamentosCargados = true;
        this.actualizarDepartamentoEstudiante();
        this.cdRef.detectChanges();
      },
    });

    this.pensumMateriaService.ObtenerMateriasPensum().subscribe({
      next: (materias) => {
        this.materias = materias;
        this.cdRef.detectChanges();
      },
      error: (error) => {
        console.error('Error obteniendo materias del pensum:', error);
      }
    });
  }
    CalificacionesEstudiantes(): void{
     this.cargando = true;
    this.error = '';

    this.calificacionesService.obtenerTodasMisCalificaciones().subscribe({
      next: (calificacion) => {
        this.calificacion = calificacion;
        this.idDepartamentoEstudiante = calificacion[0]?.idDepartamento ?? null;
        this.calificacionesCargadas = true;
        this.actualizarDepartamentoEstudiante();
            console.log('Calificaciones:', this.calificacion);

        this.cargando = false;
        this.cdRef.detectChanges();
      },
       error: () => {
        this.calificacion = [];
        this.idDepartamentoEstudiante = null;
        this.calificacionesCargadas = true;
        this.actualizarDepartamentoEstudiante();
        this.cargando = false;
        this.error = 'No se pudiron cargar las calificaciones.';
        this.cdRef.detectChanges();
      },
    });
  }

  private actualizarDepartamentoEstudiante(): void {
    if (!this.departamentosCargados || !this.calificacionesCargadas) {
      return;
    }

    const departamento = this.departamentos.find(
      (item) => item.id === this.idDepartamentoEstudiante,
    );
    this.departamentoEstudiante = departamento?.nombre || 'Departamento no disponible';
  }

}