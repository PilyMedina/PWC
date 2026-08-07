import {Routes} from '@angular/router';
import {Home} from './home/home'
import {Aula} from './aula/aula'
import {Horario} from './horario/horario'
import {CrearAdmin} from './crear-admin/crear-admin'
import {Materia} from './materia/materia'
import {PeriodoAcademico} from './periodo-academico/periodo-academico'
import {Seccion} from './seccion/seccion'

export const ADMIN_ROUTES: Routes = [
    {
        path: '',
        component: Home,
        children: [
             {
                path: '',
                redirectTo: 'home',
                pathMatch: 'full'
            },
            {
                path: 'home',
                component: Home,
            },
             {
                path: 'aula',
                component: Aula,
            },
            {
                path: 'crear-admin',
                component: CrearAdmin,
            },
            {
                path: 'horario',
                component: Horario,
            },
            {
                path: 'materia',
                component: Materia,
            },
            {
                path: 'periodo-academico',
                component: PeriodoAcademico,
            },
            {
                path: 'seccion',
                component: Seccion,
            },
        ]
    }
]