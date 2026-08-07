import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CreateAdmin} from '../../../../Models/Admin/CrearAdmin/crear-admin-form';
import { AdminItem} from '../../../../Models/Admin/CrearAdmin/crear-admin-item';


@Injectable({
  providedIn: 'root'
})
export class CrearAdminService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/registrar-admin/crear-usuario';


  crearAdmin(admin: CreateAdmin): Observable<AdminItem> {

    return this.http.post<AdminItem>(
      this.apiUrl,
      admin
    );

  }

}