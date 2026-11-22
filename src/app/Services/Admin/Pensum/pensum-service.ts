import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PensumItem } from '../../../../Models/Admin/Pensum/pensum-item';
@Injectable({
  providedIn: 'root',
})
export class PensumService {
   private readonly apiUrl = 'https://localhost:7246/api/Pensum';

  constructor(private http: HttpClient) {}

  // Crear un pensum
  crearPensum(pensum: PensumItem): Observable<any> {
    return this.http.post<any>(this.apiUrl, pensum);
  }

  // Obtener todos los pensums
  obtenerPensums(): Observable<PensumItem[]> {
    return this.http.get<PensumItem[]>(this.apiUrl);
  }
  
}
