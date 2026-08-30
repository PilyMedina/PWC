import { CommonModule } from '@angular/common';
import { Component , inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CrearMaestroService } from '../../Services/Registro/Maestro/crear-maestro-service';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-crear-maestros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-maestros.html',
  styleUrl: './crear-maestros.scss',
})
export class CrearMaestros {

  private maestroService = inject(CrearMaestroService);
  private cdr = inject(ChangeDetectorRef);

  errorVisible = false;
  mensajeError = '';
  exitoVisible = false;
  mensajeExito= '';

  maestro = {
    nombre: '',
    apellido: '',
    correo: '',
    password: '',
  };

  get camposCompletos(): boolean {
    return Object.values(this.maestro).every((valor) => String(valor).trim() !== '');
  }

  get correoValido(): boolean {
    return /^[\w.+-]+@(gmail|hotmail)\.com$/i.test(this.maestro.correo.trim());
  }

  get passwordValida(): boolean {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{9,}$/.test(
      this.maestro.password
    );
  }

  get formularioListo(): boolean {
    return this.camposCompletos && this.correoValido && this.passwordValida;
  }

  guardarMaestro(): void {
    if (!this.formularioListo) {
      return;
    }

    this.errorVisible = false;
    this.mensajeError = '';
    this.exitoVisible = false;
    this.mensajeExito = '';

    this.maestroService.crearMaestro(this.maestro)
    .subscribe({
      next: (respuesta) => {
        console.log('Repuesta de la API', respuesta);

        this.mensajeExito = 'El maestro y su usuario fueron creados correctamente';
        this.exitoVisible = true;

        this.limpiarFormulario();
        this.cdr.detectChanges();
      },

       error: (error) => {
      console.log('ERROR API:' ,error);

      this.mensajeError= 
      error?.error?.message ||
      'Ya existe un usuario con ese correo. No se puede crear el maestro';

      this.errorVisible = true;

      this.cdr.detectChanges();

      console.log('VISIBLE:', this.errorVisible)
      console.log('MENSAJE:', this.mensajeError)

    }
    })
   
  }
     limpiarFormulario(): void {
      
      this.maestro ={
        nombre : '',
        apellido: '',
        correo: '',
        password: ''

      };
    }
}
