
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SeleccionItem } from '../../../Models/Estudiantes/seleccion-item';

@Injectable({
  providedIn: 'root',
})
export class SeleccionMaterias {

  private apiUrl = 'https://localhost:7246/api/SeleccionMateria';

  constructor(private http: HttpClient) {}

  seleccionarMateria(idSeccion: number): Observable<unknown> {
    return this.http.post(
      this.apiUrl,
      { idSeccion }
    );
  }

  obtenerMateriasSeleccionadas(): Observable<SeleccionItem[]> {
    return this.http.get<SeleccionItem[]>(
      `${this.apiUrl}/MateriasSeleccionadas`
    );
  }

  EliminarMateria(inscripcionId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/eliminarSeleccion`,
      {
        params: { inscripcionId }
      }
    );
  }
}
