import { Injectable } from '@angular/core';
import { DepartamentoItem } from '../../../Models/Generales/departamento-item';
import {HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Departamento {

  private apiUrl ='https://localhost:7246/api/Departamentos';
  
  constructor(private http: HttpClient) {}

  ObtenerDepartamentos(): Observable<DepartamentoItem[]>{
    return this.http.get<DepartamentoItem[]>(this.apiUrl);
  }
}
