import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../Services/Auth/auth-service';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})

export class Login {
  
  loginForm: FormGroup;
  cargando = false;
  mensajeError = '';

  constructor(private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  )
  {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    })
  }

  iniciarSesion(){
    this.mensajeError = '';

    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }

    this.cargando = true;
    const {username, password} = this.loginForm.value;
    this.authService.login(username, password).subscribe({
      next:(response: any) => {
        localStorage.setItem('token', response.token);

        this.router.navigate(['/estudiantes'])
      },
      error:() => {
        this.cargando = false;
        this.mensajeError = 'No pudimos iniciar sesión. Verifica tus credenciales e inténtalo nuevamente.';
      }
    
    });

    
  }


}
