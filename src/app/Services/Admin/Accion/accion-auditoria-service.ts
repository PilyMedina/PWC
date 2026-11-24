import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { RespuestaAuditoria } from '../../../../Models/Admin/Accion/respuesta-auditoria';
import { ConsultaAuditoria } from '../../../../Models/Admin/Accion/consulta-auditoria';

@Injectable({
  providedIn: 'root'
})
export class AccionAuditoriaService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/admin/auditoria';

  consultar(filtros: ConsultaAuditoria): Observable<RespuestaAuditoria> {

    let params = new HttpParams();

    if (filtros.fechaDesde) {
      params = params.set('FechaDesde', filtros.fechaDesde);
    }

    if (filtros.fechaHasta) {
      params = params.set('FechaHasta', filtros.fechaHasta);
    }

    if (filtros.idUsuario != null) {
      params = params.set('IdUsuario', filtros.idUsuario);
    }

    if (filtros.accion?.trim()) {
      params = params.set('Accion', filtros.accion.trim());
    }

    if (filtros.entidad?.trim()) {
      params = params.set('Entidad', filtros.entidad.trim());
    }

    if (filtros.exito !== null && filtros.exito !== undefined) {
      params = params.set('Exito', filtros.exito);
    }

    params = params
      .set('Pagina', filtros.pagina)
      .set('TamanoPagina', filtros.tamanoPagina);

    return this.http.get<RespuestaAuditoria>(
      this.apiUrl,
      { params }
    );
  }
}