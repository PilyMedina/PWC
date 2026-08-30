import { Injectable } from '@angular/core';
import  { HttpClient, HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { BuscarEstudianteItem } from '../../../../Models/Registro/Estudiante/buscar-estudiante-item';
import { EstudianteForm } from '../../../../Models/Registro/Estudiante/estudiante-form';

@Injectable({
  providedIn: 'root',
})
export class BuscarEstudiante {
  
 private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api';

  buscarEstudiantes(
    filtro: EstudianteForm
  ): Observable<BuscarEstudianteItem[]> {

    let params = new HttpParams();

    if (filtro.matricula.trim()) {
      params = params.set('matricula', filtro.matricula.trim());
    }

    if (filtro.nombre.trim()) {
      params = params.set('nombre', filtro.nombre.trim());
    }
       if (filtro.apellido.trim()) {
      params = params.set('apellido', filtro.apellido.trim());
    }

    return this.http.get<BuscarEstudianteItem[]>(
      `${this.apiUrl}/BusquedaEstudiante/buscar`,
      { params }
    );
  }
  
  
}
