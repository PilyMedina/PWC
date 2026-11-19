import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HorarioForm } from '../../../../Models/Admin/Horario/crear-horario-form';
import { Injectable, inject } from '@angular/core';
import { HorarioItem } from '../../../../Models/Admin/Horario/horario-item';
@Injectable({
  providedIn: 'root',
})
export class HorarioService {
  
  private http = inject(HttpClient);
  private url = 'https://localhost:7246/api/admin';

  crearHorario(horario: HorarioForm): Observable<void> {
  return this.http.post<void>(
    `${this.url}/Horarios`,
    horario
  );
  }

  obtenerHorarios(): Observable<HorarioItem[]> {
  return this.http.get<HorarioItem[]>(`${this.url}/horarios`);
}

}
