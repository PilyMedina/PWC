import { Injectable } from '@angular/core';
import { SeccionItem } from '../../../../Models/Admin/Secciones/seccion-item';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { SeccionForm } from '../../../../Models/Admin/Secciones/seccion-form';
@Injectable({
  providedIn: 'root',
})
export class SeccionService {
  
  private apiUrl = 'https://localhost:7246/api/Seccion/';

  constructor(private http: HttpClient) {}

  obtenerMisSecciones(): Observable<SeccionItem[]> {
  return this.http.get<SeccionItem[]>(
    `${this.apiUrl}mis-secciones`
  );

}

obtenerSeccion(): Observable<SeccionItem[]> {
  return this.http.get<SeccionItem[]>(this.apiUrl);
}

 
  crearSeccion(seccion: SeccionForm): Observable<any> {
  return this.http.post<any>(
    `${this.apiUrl}crearSeccion`,
    seccion
  );
}

  
  


}
