import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PensumMateriaItem } from '../../../../Models/Admin/PensumMateria/pensum-materia-item';
@Injectable({
  providedIn: 'root',
})
export class PensumMateriaService {
    private readonly apiUrl = 'https://localhost:7246/api/PensumMateria/enlazar';

  constructor(private http: HttpClient) {}

  // Agregar una materia a un pensum
  agregarMateria(item: PensumMateriaItem): Observable<any> {
    return this.http.post<any>(this.apiUrl, item);
  }
 
}

