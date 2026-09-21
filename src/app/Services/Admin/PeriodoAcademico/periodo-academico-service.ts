import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PeriodoForm } from '../../../../Models/Admin/PeriodoAcademico/periodo-form';
import { PeriodoItem } from '../../../../Models/Admin/PeriodoAcademico/periodo-item';
@Injectable({
  providedIn: 'root',
})
export class PeriodoAcademicoService {
  
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/PeriodoAcademico';


  crearPeriodo(periodo: PeriodoForm): Observable<any>{
      return this.http.post<any>
      (this.apiUrl, periodo);
    }

    obtenerPeriodos(): Observable<PeriodoItem[]> {
      return this.http.get<PeriodoItem[]>(this.apiUrl);
    }

    obtenerPeriodosActivos(): Observable<PeriodoItem[]> {
      return this.http.get<PeriodoItem[]>( `${this.apiUrl}/activo`);
    }
  
}
