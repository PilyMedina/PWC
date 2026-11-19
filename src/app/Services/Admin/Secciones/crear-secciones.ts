import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// import {OfertaItem} from '../../app/Models/';
// import {MaestroItem} from '../../../../Models/Admin/Maestros/maestro-item';
// import {HorarioItem} from '../../../../Models/Admin/Horarios/horario-item';

@Injectable({
  providedIn: 'root',
})
export class CrearSecciones {
  
   private apiUrl = 'https://localhost:7246/api/';

  constructor(private http: HttpClient) {}

  //SERVICIOS PARA CREAR SECCIONES 

//   obtenerOfertas(): Observable<OfertaItem[]> {
//   return this.http.get<OfertaItem[]>(
//     `${this.apiUrl}admin/ofertas/periodo`
//   );
// }

//  obtenerMaestros(): Observable<MaestroItem[]> {
//   return this.http.get<MaestroItem[]>(
//     `${this.apiUrl}`
//   );
// }

//  obtenerHorarios(): Observable<HorarioItem[]> {
//   return this.http.get<HorarioItem[]>(
//     `${this.apiUrl}admin/horarios`
//   );
// }
//  obtenerMateria(): Observable<MateriaItem[]> {
//   return this.http.get<MateriaItem[]>(
//     `${this.apiUrl}api/Materia`
//   );
// }

}
