import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Departamento} from '../../Services/Generales/departamento';
import { CrearEstudianteService } from '../../Services/Estudiantes/crear-estudiante-service';
import { EstudianteForm } from '../../../Models/Estudiantes/estudiante-form';
import{DepartamentoItem} from '../../../Models/Generales/departamento-item';

@Component({
  selector: 'app-crear-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-estudiantes.html',
  styleUrl: './crear-estudiantes.scss',
})
export class CrearEstudiantes {

  private estudianteService = inject(CrearEstudianteService);
  private departamentoService = inject(Departamento);


  errorVisible = false;
  mensajeError = '';

  estudiante: EstudianteForm = {
    matricula: '',
    nombre: '',
    apellido: '',
    sexo: '',
    fechaNacimiento: '',
    correo: '',
    telefono: '',
    direccion: '',
    cedula: '',
    idDepartamento: 0,
    password: '',
    estudiosAnteriores: '',
    lugarEstudiosAnteriores: '',
    nombrePadre: '',
    nombreMadre: ''
  };

  // Se llenará posteriormente consumiendo el endpoint
  // de departamentos.
  departamentos: DepartamentoItem[] = [];

  ngOnInit():void{
    this.cargarDepartamentos();
  }

  cargarDepartamentos(): void {
    this.departamentoService.ObtenerDepartamentos().subscribe({
      next: (data: DepartamentoItem[]) => {
        this.departamentos = data;
        console.log('Departamentos:' , data);
      },
      error: (error) =>{
        console.error('Error al cargar departamentos:', error);
      }
    })
  }

  get formValido(): boolean {
    const campos = Object.values(this.estudiante);

    return campos.every(
      valor => String(valor).trim() !== '' && valor !== 0
    );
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
    return /^[\w.+-]+@gmail\.com$/i.test(
      this.estudiante.correo.trim()
    );
  }

  get passwordValida(): boolean {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{9,}$/.test(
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

  this.errorVisible = false;
  this.mensajeError = '';

  this.estudianteService.crearEstudiante(this.estudiante)
    .subscribe({
      next: (respuesta) => {

        console.log('Respuesta de la API:', respuesta);

        this.limpiarFormulario();
      },

      error: (error) => {

        console.error('Error al crear estudiante:', error);

        this.errorVisible = true;

        this.mensajeError =
          error.error?.message ||
          error.error ||
          'No se pudo crear el estudiante.';
      }
    });
}

  limpiarFormulario(): void {

    this.estudiante = {
      matricula: '',
      nombre: '',
      apellido: '',
      sexo: '',
      fechaNacimiento: '',
      correo: '',
      telefono: '',
      direccion: '',
      cedula: '',
      idDepartamento: 0,
      password: '',
      estudiosAnteriores: '',
      lugarEstudiosAnteriores: '',
      nombrePadre: '',
      nombreMadre: ''
    };
  }
}