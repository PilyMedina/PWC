import {Routes} from '@angular/router';
import {Home} from './home/home'
import {CrearEstudiantes} from './crear-estudiantes/crear-estudiantes'
import {Asistencia} from './asistencia/asistencia'
import {Calificaciones} from './calificaciones/calificaciones'
import {CrearMaestros} from './crear-maestros/crear-maestros'
import {DashbordEstudiantes} from './dashbord-estudiantes/dashbord-estudiantes'
import {EditarEstudiantes} from './editar-estudiantes/editar-estudiantes'
import {TodosEstudiantes} from './todos-estudiantes/todos-estudiantes'
import {BuscarEstudiante} from './buscar-estudiante/buscar-estudiante'
import {VerEstudiante} from './ver-estudiante/ver-estudiante'
import {NotaHistorica} from './nota-historica/nota-historica'
 import {Casa} from './casa/casa'
import {Password} from './password/password'
import {Inscripcion} from './inscripcion/inscripcion'
import {RegistroInscripcion} from './registro-inscripcion/registro-inscripcion'
export const REGISTRO_ROUTES: Routes = [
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
                path: 'inscripcion',
                component: Inscripcion,
            },
            {
                path: 'gestion-inscripciones',
                component: RegistroInscripcion,
            },
            {
                path: 'calificaciones',
                component: Calificaciones,
            },
            {
                path: 'nota-historica',
                component: NotaHistorica,
            },
            {
                path: 'password',
                component: Password,
            },
             {
                path: 'crear-maestros',
                component: CrearMaestros,
            },
            {
                path: 'casa',
                component: Casa,
                children : [

                    {
                        path: 'crear-estudiantes',
                        component: CrearEstudiantes,
                    },
                    {
                        path: 'editar-estudiantes/:id',
                        component: EditarEstudiantes,
                    },
                    {
                        path: 'todos-estudiantes',
                        component: TodosEstudiantes,
                    },
                    {
                        path: 'buscar-estudiante',
                        component: BuscarEstudiante,
                    },
                    {
                        path: 'ver-estudiante',
                        component: VerEstudiante,
                    }

                ]
            },
             
           
         ]
     }
 ]           


                                        