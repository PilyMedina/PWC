import { Routes } from '@angular/router';

export const routes: Routes = [
   {
    path: 'acceso',
    loadChildren: () =>
      import('./Acceso/acceso.routes')
        .then(m => m.ACCESO_ROUTES)
  },
     {
    path: 'estudiantes',
    loadChildren: () =>
      import('./Estudiantes/estudiantes.routes')
        .then(m => m.ESTUDIANTES_ROUTES)
  },
    {
    path: 'admin',
    loadChildren: () =>
      import('./Admin/admin.routes')
        .then(m => m.ADMIN_ROUTES)
  },
   {
    path: 'registro',
    loadChildren: () =>
      import('./Registro/registro.routes')
        .then(m => m.REGISTRO_ROUTES)
  }, {
    path: 'maestro',
    loadChildren: () =>
      import('./Maestro/maestro.routes')
        .then(m => m.MAESTRO_ROUTES)
  }
];
