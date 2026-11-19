import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Asistencia } from './asistencia/asistencia';
import { Calificaciones } from './calificaciones/calificaciones';
import { Secciones } from './secciones/secciones';
import { Casa } from './casa/casa';
import { Horarios } from './horarios/horarios';
export const MAESTRO_ROUTES: Routes = [
    {
        path: '',
        component: Home,
        children: [
             {
                path: '',
                redirectTo: 'casa',
                pathMatch: 'full'
            },
            {
                path: 'asistencia',
                component: Asistencia,
            },
            {
                path: 'calificaciones',
                component: Calificaciones,
            },
            {
                path: 'secciones',
                component: Secciones,
            },
            {
                path: 'horarios',
                component: Horarios,
            },

        ]
    }
]