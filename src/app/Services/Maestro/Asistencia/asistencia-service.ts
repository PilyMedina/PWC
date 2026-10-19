import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {AsistenciaItem} from '../../../../Models/Maestro/asistencia-item';
@Injectable({
  providedIn: 'root',
})
export class AsistenciaService {

   private apiUrl ='https://localhost:7246/api/AsistenciaDocente';
    
    constructor(private http: HttpClient) {}


    registrarAsistencia(
  asistencia: AsistenciaItem
): Observable<string> {

  return this.http.post(
    this.apiUrl,
    asistencia,
    {
      responseType: 'text'
    }
  );
}
  
}
