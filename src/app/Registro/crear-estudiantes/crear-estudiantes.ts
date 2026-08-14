import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crear-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-estudiantes.html',
  styleUrl: './crear-estudiantes.scss',
})
export class CrearEstudiantes {
  estudiante = {
    matricula: '',
    nombre: '',
    apellido: '',
    sexo: '',
    telefono: '',
    direccion: '',
    cedula: '',
    id_departamento: '',
    fecha_naci: '',
    estudios_anteriores: '',
    lugar_estudios_anteriores: '',
    nombre_padre: '',
    nombre_madre: '',
    correo: '',
    password: '',
  };

  departamentos = [
    { value: '1', label: 'Santiago' },
    { value: '2', label: 'Duarte' },
    { value: '3', label: 'Samaná' },
    { value: '4', label: 'Puerto Plata' },
    { value: '5', label: 'La Vega' },
    { value: '6', label: 'San Cristóbal' },
  ];

  get formValido(): boolean {
    const campos = Object.values(this.estudiante);
    return campos.every((valor) => String(valor).trim() !== '');
  }

  get telefonoValido(): boolean {
    return /^\d{10}$/.test(this.estudiante.telefono.trim());
  }

  get cedulaValida(): boolean {
    return /^\d{11}$/.test(this.estudiante.cedula.trim());
  }

  get sexoValido(): boolean {
    const valor = this.estudiante.sexo.trim().toUpperCase();
    return valor === 'F' || valor === 'M';
  }

  get correoValido(): boolean {
    return /^[\w.+-]+@gmail\.com$/i.test(this.estudiante.correo.trim());
  }

  get passwordValida(): boolean {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{+9}$/.test(
      this.estudiante.password
    );
  }

  get formularioListo(): boolean {
    return (
      this.formValido &&
      this.sexoValido &&
      this.telefonoValido &&
      this.cedulaValida &&
      this.correoValido &&
      this.passwordValida
    );
  }

  inscribir(): void {
    if (!this.formularioListo) {
      return;
    }

    console.log('Estudiante inscrito:', this.estudiante);
  }
}
