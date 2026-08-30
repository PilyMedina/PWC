import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { DashbordEstudiantes } from '../dashbord-estudiantes/dashbord-estudiantes';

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

  toggleMenu(): void {
    this.menuVisible = !this.menuVisible;
  }

  toggleEstudiantes(): void {
    this.estudiantesAbierto = !this.estudiantesAbierto;
  }

  closeMenu(): void {
    this.menuVisible = false;
  }
}

