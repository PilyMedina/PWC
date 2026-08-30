import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

export type StudentSection = 'buscar' | 'agregar' | 'editar' | 'todos';

@Component({
  selector: 'app-dashbord-estudiantes',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet
  ],
  templateUrl: './dashbord-estudiantes.html',
  styleUrl: './dashbord-estudiantes.scss',
})
export class DashbordEstudiantes {

  readonly tabs = [
    {
      key: 'buscar',
      label: 'Buscar estudiante',
      icon: 'search',
      route: 'buscar'
    },
    {
      key: 'agregar',
      label: 'Agregar estudiante',
      icon: 'person_add',
      route: 'agregar'
    },
    {
      key: 'todos',
      label: 'Todos los estudiantes',
      icon: 'list',
      route: 'todos'
    },
    {
      key: 'editar',
      label: 'Editar estudiante',
      icon: 'edit',
      route: 'editar-estudiante'
    }
  ];

}