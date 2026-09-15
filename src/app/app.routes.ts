import { Routes } from '@angular/router';
import { authGuard } from './Core/Guards/auth-guard';
import { roleGuard } from './Core/Guards/role-guard';


export const routes: Routes = [
   {
    path: 'acceso',
    loadChildren: () =>
      import('./Acceso/acceso.routes')
        .then(m => m.ACCESO_ROUTES)
  },
     {
    path: 'estudiantes',

    canActivate:[
      authGuard,
      roleGuard(['Estudiante'])
    ],

    loadChildren: () =>
      import('./Estudiantes/estudiantes.routes')
        .then(m => m.ESTUDIANTES_ROUTES)
  },
    {
    path: 'admin',

     canActivate:[
      authGuard,
      roleGuard(['Administrador'])
    ],

    loadChildren: () =>
      import('./Admin/admin.routes')
        .then(m => m.ADMIN_ROUTES)
  },
   {
    path: 'registro',

     canActivate:[
      authGuard,
      roleGuard(['Registro'])
    ],

    loadChildren: () =>
      import('./Registro/registro.routes')
        .then(m => m.REGISTRO_ROUTES)
  }, {
    path: 'maestro',

     canActivate:[
      authGuard,
      roleGuard(['Maestro'])
    ],


    loadChildren: () =>
      import('./Maestro/maestro.routes')
        .then(m => m.MAESTRO_ROUTES)
  },
   {
    path: '**',
    redirectTo: 'acceso'
  }
];
