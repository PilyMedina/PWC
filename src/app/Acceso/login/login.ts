import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FormBuilder, Validators , ReactiveFormsModule} from '@angular/forms';

import { AuthService } from '../../Core/Services/auth-service';
@Component({
  selector: 'app-acceso',
  standalone: true,

  imports: [
    FormsModule,
    ReactiveFormsModule
  ],

  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);


  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  cargando: boolean = false;

  mensajeError: string = '';
  credencialesIncorrectas = false;


  iniciarSesion(): void {

    this.mensajeError = '';
    this.credencialesIncorrectas = false;

      if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const username = this.loginForm.value.username;
    const password = this.loginForm.value.password;

    if (!username || !password) {
      return;
    }


    this.cargando = true;


    this.authService.login(username, password).subscribe({
      next: (respuesta) => {

          this.cargando = false;


          if (!respuesta.success) {

            this.mensajeError =
              respuesta.message || 'No se pudo iniciar sesión.';
            this.credencialesIncorrectas = true;

            return;
          }


          const rol = this.authService.obtenerRol();


          switch (rol) {

            case 'Administrador':

              this.router.navigate(['/admin']);

              break;


            case 'Registro':

              this.router.navigate(['/registro']);

              break;


            case 'Maestro':

              this.router.navigate(['/maestro']);

              break;


            case 'Estudiante':

              this.router.navigate(['/estudiantes']);

              break;


            default:

              this.mensajeError =
                'El usuario no tiene un rol válido.';

              this.authService.logout();

              break;
          }

        },


        error: (error) => {

          this.cargando = false;
          this.credencialesIncorrectas = error.status === 401;

          console.error(
            'Error al iniciar sesión:',
            error
          );


          if (error.error?.message) {

            this.mensajeError =
              error.error.message;

          } else {

            this.mensajeError =
              'No se pudo iniciar sesión. Verifique sus credenciales.';
          }
        }

      });
    
  }
    mostrarPassword = false;

togglePassword(): void {
  this.mostrarPassword = !this.mostrarPassword;
}
}