import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CrearNotaHistorica } from '../../../../Models/Registro/Nota_Historica/crear-nota-historica';
import { Observable } from 'rxjs';
import { NotaHistoricaItem } from '../../../../Models/Registro/Nota_Historica/nota-historica-item';

@Injectable({
  providedIn: 'root',
})
export class NotaHistoricaService {
    private http = inject(HttpClient);
   private apiUrl = 'https://localhost:7246/api/NotaHistorica';

  // Obtener todas las notas históricas
  obtenerNotasHistoricas(): Observable<NotaHistoricaItem[]> {
    return this.http.get<NotaHistoricaItem[]>(this.apiUrl);
  }

  // Obtener las notas históricas de un estudiante
  obtenerPorEstudiante(idEstudiante: number): Observable<NotaHistoricaItem[]> {
    return this.http.get<NotaHistoricaItem[]>(
      `${this.apiUrl}/estudiante/${idEstudiante}`
    );
  }

  // Registrar una nota histórica
  crearNotaHistorica(
    nota: CrearNotaHistorica
  ): Observable<NotaHistoricaItem> {
    return this.http.post<NotaHistoricaItem>(this.apiUrl, nota);
  }

  actualizarNotaHistorica(
    id: number,
    nota: CrearNotaHistorica
  ): Observable<NotaHistoricaItem> {
    return this.http.put<NotaHistoricaItem>(
      `${this.apiUrl}/${id}`,
      nota
    );
  }

  eliminarNotaHistorica(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
