import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MaestroForm } from '../../../../Models/Registro/Maestro/maestro-form';
@Injectable({
  providedIn: 'root',
})
export class CrearMaestroService {

  private http = inject(HttpClient);
  private url = 'https://localhost:7246/api/Maestro';

  crearMaestro(maestro: MaestroForm):Observable<any>{
    return this.http.post<any>(
      `${this.url}/registrar-maestro/crear-usuario`,
      maestro
    );
  }
}
