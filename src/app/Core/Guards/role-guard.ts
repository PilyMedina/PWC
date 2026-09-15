import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../Services/auth-service';
import { Router } from '@angular/router';

export const roleGuard = (rolesPermitidos: string[]): CanActivateFn  => {
 return () =>{
  const authService = inject(AuthService);
  const router = inject(Router);

  const rol = authService.obtenerRol();

  if(rol !== null && rolesPermitidos.includes(rol)){
    return true;
  }
  return router.createUrlTree(['/acceso/login']);
 }
};
