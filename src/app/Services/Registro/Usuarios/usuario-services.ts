import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UsuarioItem } from '../../../../Models/Registro/Usuarios/UsuarioItem';

@Injectable({
  providedIn: 'root',
})
export class UsuarioServices {
    private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7246/api/Usuarios';

  obtenerTodos(): Observable<UsuarioItem[]> {
    return this.http.get<UsuarioItem[]>(this.apiUrl);
}
}
