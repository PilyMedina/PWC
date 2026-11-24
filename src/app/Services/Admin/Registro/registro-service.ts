import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CreateRegistro } from '../../../../Models/Admin/Registro/create-registro';
import { RegistroResponse } from '../../../../Models/Admin/Registro/registro-response';

@Injectable({
  providedIn: 'root'
})
export class RegistroService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/Registro';

  crearRegistro(dto: CreateRegistro): Observable<RegistroResponse> {

    return this.http.post<RegistroResponse>(
      `${this.apiUrl}/registrar-registro/crear-usuario`,
      dto
    );
  }
}