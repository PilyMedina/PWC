import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SeleccionItem } from '../../../Models/Estudiantes/seleccion-item';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class SeleccionMaterias {
  
    private apiUrl = 'https://localhost:7246/api/SeleccionMateria';

      constructor(private http: HttpClient) {}

      seleccionarMateria(item: SeleccionItem): Observable<any> {
      return this.http.post(this.apiUrl,item, {responseType: 'text'});
      }


      EliminarMateria(inscripcionId: number): Observable<void> {
  return this.http.delete<void>(
    `${this.apiUrl}/eliminarSeleccion/${inscripcionId}`
  );
}
}
