import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HorarioItem } from '../../../Models/Estudiantes/horario-item';

@Injectable({
  providedIn: 'root',
})
export class HorarioService {

  private apiUrl = 'https://localhost:7246/api/SeleccionMateria/';

      constructor(private http: HttpClient) {}

 MateriasSeleccionadas(): Observable<HorarioItem[]> {
       return this.http.get<HorarioItem[]>(
         `${this.apiUrl}MateriasSeleccionadas`
       );
     }
}
