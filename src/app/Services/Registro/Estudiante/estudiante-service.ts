import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BuscarEstudianteItem } from '../../../../Models/Registro/Estudiante/buscar-estudiante-item';
import {inject} from '@angular/core';
import { ActualizarEstudiantes } from '../../../../Models/Registro/Estudiante/actualizar-estudiante';
import { EstudianteForm } from '../../../../Models/Registro/Estudiante/estudiante-form';
@Injectable({
  providedIn: 'root',
})
export class EstudianteService {
  
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api';

    buscarEstudiantes(texto: string): Observable<BuscarEstudianteItem[]> {

    const params = new HttpParams()
      .set('texto', texto);

    return this.http.get<BuscarEstudianteItem[]>(
      `${this.apiUrl}/BusquedaEstudiante/buscar`,
      { params }
    );


  }
  obtenerEstudiantePorId(id: number): Observable<EstudianteForm> {
  return this.http.get<EstudianteForm>(
    `${this.apiUrl}/RegistroEstudiante/${id}`
  );
}
 
  actualizarEstudiante(
  id: number,
  estudiante: ActualizarEstudiantes
): Observable<string> {
  return this.http.put(
    `${this.apiUrl}/RegistroEstudiante/${id}`,
    estudiante,
    { responseType: 'text' }
  );
}
obtenerTodosLosEstudiantes(): Observable<BuscarEstudianteItem[]> {
  return this.http.get<BuscarEstudianteItem[]>(
    `${this.apiUrl}/RegistroEstudiante`
  );
}
}
