import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CambiarPassword as CambiarPasswordRequest } from '../../../../Models/Registro/Password/cambiar-password';

@Injectable({
  providedIn: 'root',
})
export class CambiarPassword {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/Auth';
  
  
  // Cambiar contraseña de un usuario desde Registro.

  cambiarPassword(datos: CambiarPasswordRequest): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/registro/cambiar-password`,
      datos
    );
  }    
}
