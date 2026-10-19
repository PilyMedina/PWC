import { Injectable } from '@angular/core';
import { SeccionItem } from './../../../Models/Admin/Secciones/seccion-item';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class SeccionesDisponibles {
  
  private apiUrl = 'https://localhost:7246/api/Seccion/';

  constructor(private http: HttpClient) {}

  obtenerSeccionesDisponibles(): Observable<SeccionItem[]> {
  return this.http.get<SeccionItem[]>(
    `${this.apiUrl}Secciones-disponibles`
  );

  

}
}
  