import {Routes} from '@angular/router';
import {Home} from './home/home'
import {Calificaciones} from './calificaciones/calificaciones';
import { Horarios } from './horarios/horarios';
import { Seleccion } from './seleccion/seleccion';
import { Dashboard } from './dashboard/dashboard';

export const ESTUDIANTES_ROUTES: Routes = [
    {
        path: '',
        component: Home,
        children: [
             {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path: 'dashboard',
                component: Dashboard,
            },
            {
                path: 'calificaciones',
                component: Calificaciones,
            },
            {
                path: 'horarios',
                component: Horarios,
            },
            {
                path: 'seleccion',
                component: Seleccion,
            },

        ]
    }
]