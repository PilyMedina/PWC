import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MateriaItem} from '../../../../Models/Admin/Materia/materia-item';
import { MateriaForm } from '../../../../Models/Admin/Materia/materia-form';
@Injectable({
  providedIn: 'root'
})
export class MateriaService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/Materia';

 

  obtenerMateria(id: number): Observable<MateriaItem> {
    return this.http.get<MateriaItem>(`${this.apiUrl}/${id}`);
  }
  crearMateria(materia: MateriaForm): Observable<any>{
    return this.http.post<any>
    (this.apiUrl, materia);
  }
  obtenerMaterias() {
  return this.http.get<MateriaItem[]>(
    'https://localhost:7246/api/Materia/obtenerMaterias'
  );
}
}