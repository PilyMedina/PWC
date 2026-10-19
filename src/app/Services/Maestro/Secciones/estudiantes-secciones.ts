import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { EstudiantesSeccionesItems } from '../../../../Models/Maestro/estudiantes-secciones-items';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class EstudiantesSecciones {
  
  private apiUrl ='https://localhost:7246/api/Inscripcion/seccion/estudiantes';
  
  constructor(private http: HttpClient) {}
  
  //Obtienes los estudiantes de una seccion
  ObtenerEstudiantesSeccion(idSeccion: number): Observable<EstudiantesSeccionesItems[]>{
    const params = new HttpParams().set('idSeccion', idSeccion);
    return this.http.get<EstudiantesSeccionesItems[]>(this.apiUrl, { params });
  }
}
