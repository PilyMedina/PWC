import {Routes} from '@angular/router';
import {Home} from './home/home'
import {CrearEstudiantes} from './crear-estudiantes/crear-estudiantes'
import {Asistencia} from './asistencia/asistencia'
import {Calificaciones} from './calificaciones/calificaciones'
import {CrearMaestros} from './crear-maestros/crear-maestros'

export const REGISTRO_ROUTES: Routes = [
    {
        path: '',
        component: Home,
        children: [
             {
                path: '',
                redirectTo: 'crear-estudiantes',
                pathMatch: 'full'
            },
            {
                path: 'crear-estudiantes',
                component: CrearEstudiantes,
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
                path: 'crear-maestros',
                component: CrearMaestros,
            },
         ]
     }
 ]           


                                        