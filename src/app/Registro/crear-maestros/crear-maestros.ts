import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crear-maestros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-maestros.html',
  styleUrl: './crear-maestros.scss',
})
export class CrearMaestros {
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
    return /^[\w.+-]+@gmail\.com$/i.test(this.maestro.correo.trim());
  }

  get passwordValida(): boolean {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/.test(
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

    console.log('Maestro a guardar:', this.maestro);
  }
}
