import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MateriaItem} from '../../../../Models/Admin/Materia/materia-item';

@Injectable({
  providedIn: 'root'
})
export class MateriaService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5246/api/Materia';

  obtenerMaterias(): Observable<MateriaItem[]> {
    return this.http.get<MateriaItem[]>(this.apiUrl);
  }

  obtenerMateria(id: number): Observable<MateriaItem> {
    return this.http.get<MateriaItem>(`${this.apiUrl}/${id}`);
  }
}