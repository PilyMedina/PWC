import {Routes} from '@angular/router';
import {Home} from './home/home'
import {Aula} from './aula/aula'
import {Horario} from './horario/horario'
import {CrearAdmin} from './crear-admin/crear-admin'
import {Materia} from './materia/materia'
import {PeriodoAcademico} from './periodo-academico/periodo-academico'
import {Seccion} from './seccion/seccion'
import {OfertaAcademica} from './oferta-academica/oferta-academica'
import {Casa} from './casa/casa'
export const ADMIN_ROUTES: Routes = [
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
             {
                path: 'oferta-academica',
                component: OfertaAcademica,
            },
        ]
    }
]