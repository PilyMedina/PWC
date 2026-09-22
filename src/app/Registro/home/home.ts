import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { DashbordEstudiantes } from '../dashbord-estudiantes/dashbord-estudiantes';
import { AuthService } from '../../Core/Services/auth-service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, DashbordEstudiantes],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  menuVisible = false;
  estudiantesAbierto = false;

 nombre: string | null = null;
    apellido: string | null = null;


  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.nombre = this.authService.obtenerNombre();
    this.apellido = this.authService.obtenerApellido();

  }



  toggleMenu(): void {
    this.menuVisible = !this.menuVisible;
  }

  toggleEstudiantes(): void {
    this.estudiantesAbierto = !this.estudiantesAbierto;
  }

  closeMenu(): void {
    this.menuVisible = false;
  }

  //  private authService = inject(AuthService);
  private router = inject(Router);

  cerrarSesion(): void {
    this.authService.logout();

    this.router.navigate(['/acceso']);
  }
}


