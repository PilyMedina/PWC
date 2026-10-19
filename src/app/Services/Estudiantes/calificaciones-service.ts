import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CalificacionItem } from '../../../Models/Estudiantes/calificacion-item';

@Injectable({
  providedIn: 'root',
})
export class CalificacionesService {
  
   private apiUrl ='https://localhost:7246/api/Calificacion/mis-calificaciones';
    
    constructor(private http: HttpClient) {}
  
    ObtenerCalificaciones(): Observable<CalificacionItem[]>{
      return this.http.get<CalificacionItem[]>(this.apiUrl);
    }
}
