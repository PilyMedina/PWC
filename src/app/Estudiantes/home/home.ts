import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from '../../Core/Services/auth-service';
import { Router } from '@angular/router';
import { CalificacionesItem } from '../../../Models/Registro/Calificaciones/calificaciones-item';
import { DepartamentoItem } from '../../../Models/Generales/departamento-item';
import { CalificacionesService } from '../../Services/Registro/Calificaciones/calificaciones-service';
import { Departamento } from '../../Services/Generales/departamento';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  openMenu = false;

    nombre: string | null = null;
    apellido: string | null = null;
    departamento = 'Cargando departamento...';

  private readonly calificacionesService = inject(CalificacionesService);
  private readonly departamentoService = inject(Departamento);
  private readonly cdr = inject(ChangeDetectorRef);
  private departamentos: DepartamentoItem[] = [];
  private idDepartamentoEstudiante: number | null = null;
  private departamentosCargados = false;
  private calificacionesCargadas = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.nombre = this.authService.obtenerNombre();
    this.apellido = this.authService.obtenerApellido();

    this.departamentoService.ObtenerDepartamentos().subscribe({
      next: (departamentos) => {
        this.departamentos = departamentos;
        this.departamentosCargados = true;
        this.actualizarDepartamento();
        this.cdr.detectChanges();
      },
      error: (error: unknown) => {
        console.error('Error obteniendo departamentos:', error);
        this.departamentosCargados = true;
        this.actualizarDepartamento();
        this.cdr.detectChanges();
      },
    });

    this.calificacionesService.obtenerTodasMisCalificaciones().subscribe({
      next: (calificaciones: CalificacionesItem[]) => {
        this.idDepartamentoEstudiante = calificaciones[0]?.idDepartamento ?? null;
        this.calificacionesCargadas = true;
        this.actualizarDepartamento();
        this.cdr.detectChanges();
      },
      error: (error: unknown) => {
        console.error('Error obteniendo el departamento del estudiante:', error);
        this.calificacionesCargadas = true;
        this.actualizarDepartamento();
        this.cdr.detectChanges();
      },
    });
  }

  private actualizarDepartamento(): void {
    if (!this.departamentosCargados || !this.calificacionesCargadas) {
      return;
    }

    const departamento = this.departamentos.find(
      (item) => item.id === this.idDepartamentoEstudiante,
    );
    this.departamento = departamento?.nombre || 'Departamento no disponible';
  }

  toggleMenu()
  {
    this.openMenu = !this.openMenu;
  }

  // private authService = inject(AuthService);
  private router = inject(Router);

  cerrarSesion(): void {
    this.authService.logout();

    this.router.navigate(['/acceso']);
  }
}
