
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { RegistroEstudianteMaterias } from '../../../../Models/Registro/Inscripcion/registro-estudiante-materias';
import { RegistroSeleccionarMateria } from '../../../../Models/Registro/Inscripcion/registro-seleccionar-materia';
import { RegistroInscripcionRespuesta } from '../../../../Models/Registro/Inscripcion/registro-inscripcion-respuesta';

@Injectable({
  providedIn: 'root'
})
export class RegistroInscripcionService {

  private http = inject(HttpClient);

  private readonly apiUrl =
    'https://localhost:7246/api/RegistroInscripcion';

  // Consultar materias del estudiante dentro de una oferta específica.
  obtenerMateriasEstudiante(
    idEstudiante: number,
    idOferta: number
  ): Observable<RegistroEstudianteMaterias> {

    const params = new HttpParams()
      .set('idOferta', idOferta);

    return this.http.get<RegistroEstudianteMaterias>(
      `${this.apiUrl}/estudiante/${idEstudiante}/materias`,
      { params }
    );
  }

  // Registrar una materia para el estudiante.
  seleccionarMateria(
    datos: RegistroSeleccionarMateria
  ): Observable<RegistroInscripcionRespuesta> {

    return this.http.post<RegistroInscripcionRespuesta>(
      `${this.apiUrl}/seleccionar`,
      datos
    );
  }

  // Retirar una materia sin eliminar el registro histórico.
  retirarMateria(
    idInscripcion: number
  ): Observable<RegistroInscripcionRespuesta> {

    return this.http.delete<RegistroInscripcionRespuesta>(
      `${this.apiUrl}/retirar/${idInscripcion}`
    );
  }
}
