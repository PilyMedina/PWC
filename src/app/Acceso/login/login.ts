import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../Services/Auth/auth-service';
import { Router } from '@angular/router';
import { errorContext } from 'rxjs/internal/util/errorContext';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})

export class Login {
  
  loginForm: FormGroup;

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
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }
     console.log(this.loginForm.value);
     
    const {username, password} = this.loginForm.value;
    this.authService.login(username, password).subscribe({
      next:(response: any) => {
        localStorage.setItem('token', response.token);

        this.router.navigate(['/estudiantes'])
      },
      error:(err) => {
        console.error(err);
        alert('Usuario o contrasenas incorrectos');
      }
    
    });

    
  }


}
