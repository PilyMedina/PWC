import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CalificacionesItem,GuardarCalificacionItem}from '../../../../Models/Registro/Calificaciones/calificaciones-item';
import { ActualizarCalificacionItem } from '../../../../Models/Registro/Calificaciones/actualizar-calificacion-item';
@Injectable({
  providedIn: 'root',
})
export class CalificacionesService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/Calificacion';

  obtenerCalificaciones(idSeccion: number): Observable<CalificacionesItem[]> {
    return this.http.post<CalificacionesItem[]>(
      this.apiUrl,
      { idSeccion }
    );
  }

  guardarCalificacion(
    calificacion: GuardarCalificacionItem
  ): Observable<string> {
    return this.http.post(this.apiUrl, calificacion, {
      responseType: 'text',
    });
  }
   actualizarCalificacion(
    idCalificacion: number,
    datos: ActualizarCalificacionItem
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${idCalificacion}`,
      {
        idCalificacion: datos.idCalificacion,
        primerCalificacion: datos.primerCalificacion,
        segundaCalificacion: datos.segundaCalificacion
      }
    );
  }

obtenerMisCalificaciones(): Observable<CalificacionesItem[]> {
  return this.http.get<CalificacionesItem[]>(
  `${this.apiUrl}/mis-calificaciones`
  );
}
obtenerTodasMisCalificaciones(): Observable<CalificacionesItem[]> {
  return this.http.get<CalificacionesItem[]>(
  `${this.apiUrl}/todas-mis-calificaciones`
  );
}

}
