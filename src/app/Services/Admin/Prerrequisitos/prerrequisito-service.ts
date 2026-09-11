import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {PrerrequisitoForm} from '../../../../Models/Admin/Prerrequisito/prerrequisito-form';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class PrerrequisitoService {
  
   private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/Prerrequisito';

  guardarPrerrequisito(prerrequisito: PrerrequisitoForm): Observable<any>{
    return this.http.post<any>
    (this.apiUrl, prerrequisito);
  }

}
