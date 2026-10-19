import { Injectable , inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable , tap} from 'rxjs';
import { LoginResponse } from '../../../Models/Generales/login-response';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7246/api/Auth';

  login(userName: string, password: string): Observable<LoginResponse>{
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,{
        userName,
        password
      }
    ).pipe(
      tap(respuesta =>{
        if(respuesta.success && respuesta.token){

          localStorage.setItem('token', respuesta.token);
          localStorage.setItem('userName', respuesta.userName);
          localStorage.setItem('nombre', respuesta.nombre);
          localStorage.setItem('apellido', respuesta.apellido);
          localStorage.setItem('roles', JSON.stringify(respuesta.roles));
           console.log('Sesión iniciada para:', respuesta.userName);
        }
      })
      
    )
  }
  obtenerToken(): string | null{
    return localStorage.getItem('token');
  }

  obtenerUserName(): string | null{
    return localStorage.getItem('userName');
  }

  obtenerNombre(): string | null{
    return localStorage.getItem('nombre');
  }
   obtenerApellido(): string | null{
    return localStorage.getItem('apellido');
  }


  obtenerRoles(): string[]{
    const roles = localStorage.getItem('roles');
    if(!roles){
      return [];
    }
    try{
      return JSON.parse(roles);

    }catch{
      return [];
    }
  }

  obtenerRol(): string | null{
    const roles = this.obtenerRoles();
    return roles.length > 0 ? roles[0] : null;
  }

  estasAutenticado(): boolean{
    return !!this.obtenerToken();
  }

  logout(): void{
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('roles');
    localStorage.removeItem('nombre');
     localStorage.removeItem('apellido');
     
    

  }
  
}
