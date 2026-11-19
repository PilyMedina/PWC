import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HorarioDocente } from '../../../../Models/Maestro/horario-docente';
@Injectable({
  providedIn: 'root',
})
export class HorarioDocenteService {
    private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/HorarioDocente';

  obtenerHorariosMaestro(): Observable<HorarioDocente[]> {
    return this.http.get<HorarioDocente[]>(
      `${this.apiUrl}/maestro`
    );
  }

}
