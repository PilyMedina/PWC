import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SeccionOcupacion } from '../../../../Models/Registro/Seccion_Signal/seccion-ocupacion';

@Injectable({
  providedIn: 'root',
})
export class SeccionOcupacionService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7246/api/SeccionOcupacion/oferta';

  obtenerOcupacion(idOferta: number): Observable<SeccionOcupacion[]> {
    return this.http.get<SeccionOcupacion[]>(`${this.apiUrl}/${idOferta}`);
  }
}
