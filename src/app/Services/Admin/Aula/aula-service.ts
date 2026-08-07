import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AulaItem} from '../../../../Models/Admin/Aula/aula-item';
import { AulaForm } from '../../../../Models/Admin/Aula/aula-form';

@Injectable({
  providedIn: 'root'
})
export class AulaService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/admin/aulas'; 

  obtenerAulas(): Observable<AulaItem[]> {
    return this.http.get<AulaItem[]>(this.apiUrl);
  }
   obtenerAulaPorId(id: number): Observable<AulaItem> {
  return this.http.get<AulaItem>(`${this.apiUrl}/${id}`);
}

  crearAula(aula: AulaForm): Observable<AulaItem> {
    return this.http.post<AulaItem>(this.apiUrl, aula);
  }

  actualizarAula(id: number, aula: AulaForm): Observable<AulaItem> {
    return this.http.put<AulaItem>(`${this.apiUrl}/${id}`, aula);
  }

  eliminarAula(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}