import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EstudianteForm } from '../../../../Models/Registro/Estudiante/estudiante-form';
@Injectable({
  providedIn: 'root'
})
export class CrearEstudianteService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/Estudiante';
  

  crearEstudiante(estudiante: EstudianteForm): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/registrar-estudiante/crear-usuario`,
      estudiante
    );
  }
  
}