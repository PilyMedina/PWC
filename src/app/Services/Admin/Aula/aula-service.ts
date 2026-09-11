import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AulaItem } from '../../../../Models/Admin/Aula/aula-item';
import { AulaForm } from '../../../../Models/Admin/Aula/aula-form';
import { AulaResponse } from '../../../../Models/Admin/Aula/aula-response';
@Injectable({
  providedIn: 'root',
})
export class AulaService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/admin/aulas';

  obtenerAulas(): Observable<AulaResponse> {
    return this.http.get<AulaResponse>(this.apiUrl);
  }

  crearAula(aula: AulaForm): Observable<AulaItem> {
    return this.http.post<AulaItem>(this.apiUrl, aula);
  }

  actualizarAula(aula: AulaItem): Observable<AulaItem> {
    return this.http.put<AulaItem>(this.apiUrl, aula);
  }
}

 