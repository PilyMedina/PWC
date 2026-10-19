import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PensumMateriaItem } from '../../../Models/Estudiantes/pensum-materia-item';
@Injectable({
  providedIn: 'root',
})
export class PensumMateriaService {
  private apiUrl ='https://localhost:7246/api/PensumMateria';
    
    constructor(private http: HttpClient) {}
  
    ObtenerMateriasPensum(): Observable<PensumMateriaItem[]>{
      return this.http.get<PensumMateriaItem[]>(this.apiUrl);
    }
}
