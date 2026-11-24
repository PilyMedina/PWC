import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OfertaForm } from '../../../../Models/Admin/OfertaAcademica/oferta-form';
import { OfertaItem } from '../../../../Models/Admin/OfertaAcademica/oferta-item';
@Injectable({
  providedIn: 'root',
})
export class OfertaAcademicaService {
   private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/admin/Ofertas/';

crearOferta(oferta: OfertaForm): Observable<any> {
  return this.http.post<any>(`${this.apiUrl}crearOferta`, oferta);
}

  obtenerPorPeriodo(
    periodoId: number
  ): Observable<OfertaItem[] | { data: OfertaItem[] }> {
  return this.http.get<OfertaItem[] | { data: OfertaItem[] }>(
    `${this.apiUrl}periodo/${periodoId}`
  );
}
 obtenerOferta(periodoId: number) {
  return this.http.get<any>(
    `${this.apiUrl}periodo/${periodoId}`
  );
}
obtenerOfertaActiva(): Observable<OfertaItem> {
  return this.http.get<OfertaItem>(
    `${this.apiUrl}activa`
  );
}
actualizarOferta(oferta: OfertaItem): Observable<any> {
  return this.http.put(
    `${this.apiUrl}${oferta.idOferta}`,
    oferta
  );
}
}
