import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MaestroItem } from '../../../../Models/Admin/Maestros/maestro-item';
@Injectable({
  providedIn: 'root',
})
export class Maestro {
  
    private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/admin/Maestros';

  obtenerMaestros(): Observable<MaestroItem[]> {
    return this.http.get<MaestroItem[]>(this.apiUrl);
  }
  
}
