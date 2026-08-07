import {Routes} from '@angular/router';
import { Recuperacion } from './recuperacion/recuperacion';
import {Login} from './login/login';

export const ACCESO_ROUTES: Routes = [
    {
        path: '',
        component: Login,
        children: [
             {
                path: '',
                redirectTo: 'login',
                pathMatch: 'full'
            },
            {
                path: 'login',
                component: Login,
            },
            {
                path: 'recuperacion',
                component: Recuperacion,
            },
           

        ]
    }
]