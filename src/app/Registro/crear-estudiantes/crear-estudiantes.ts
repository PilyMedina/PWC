import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Departamento} from '../../Services/Generales/departamento';
import { CrearEstudianteService } from '../../Services/Registro/Estudiante/crear-estudiante-service';
import { EstudianteForm } from '../../../Models/Registro/Estudiante/estudiante-form';
import{DepartamentoItem} from '../../../Models/Generales/departamento-item';
import { ChangeDetectorRef } from '@angular/core';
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
  private cdr = inject(ChangeDetectorRef);

  errorVisible = false;
  mensajeError = '';
  exitoVisible = false;
  mensajeExito = '';

  estudiante: EstudianteForm = {
    idEstudiante: 0,
    matricula: '',
    nombre: '',
    apellido: '',
    sexo: '',
    fechaNacimiento: '',
    correo: '',
    telefono: '',
    direccion: '',
    cedula: '',
    departamento: '',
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

  // get formValido(): boolean {
  //   const campos = Object.values(this.estudiante);

  //   return campos.every(
  //     valor => String(valor).trim() !== '' && valor !== 0
  //   );
  // }

  // get telefonoValido(): boolean {
  //   return /^\d{10}$/.test(this.estudiante.telefono.trim());
  // }

  // get cedulaValida(): boolean {
  //   return /^\d{11}$/.test(this.estudiante.cedula.trim());
  // }

  // get sexoValido(): boolean {
  //   const valor = this.estudiante.sexo.trim().toUpperCase();

  //   return valor === 'F' || valor === 'M';
  // }

  //  get correoValido(): boolean {
  //   return /^[\w.+-]+@(gmail|hotmail)\.com$/i.test(this.estudiante.correo.trim());
  // }


  // get passwordValida(): boolean {
  //   return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{9,}$/.test(
  //     this.estudiante.password
  //   );
  // }

  // get formularioListo(): boolean {
  //   return (
  //     this.formValido &&
  //     this.sexoValido &&
  //     this.telefonoValido &&
  //     this.cedulaValida &&
  //     this.correoValido &&
  //     this.passwordValida
  //   );
  // }

  
get formValido(): boolean {
  const camposObligatorios = [
    this.estudiante.matricula,
    this.estudiante.nombre,
    this.estudiante.apellido,
    this.estudiante.sexo,
    this.estudiante.fechaNacimiento,
    this.estudiante.correo,
    this.estudiante.telefono,
    this.estudiante.direccion,
    this.estudiante.cedula,
    this.estudiante.password,
    this.estudiante.estudiosAnteriores,
    this.estudiante.lugarEstudiosAnteriores,
    this.estudiante.nombrePadre,
    this.estudiante.nombreMadre
  ];

  return (
    camposObligatorios.every(
      valor => String(valor ?? '').trim() !== ''
    ) &&
    this.estudiante.idDepartamento > 0
  );
}

get telefonoValido(): boolean {
  return /^\d{10}$/.test(
    String(this.estudiante.telefono ?? '').trim()
  );
}

get cedulaValida(): boolean {
  return /^\d{11}$/.test(
    String(this.estudiante.cedula ?? '').trim()
  );
}

get sexoValido(): boolean {
  const valor = String(this.estudiante.sexo ?? '')
    .trim()
    .toUpperCase();

  return valor === 'F' || valor === 'M';
}

get correoValido(): boolean {
  return /^[\w.+-]+@(gmail|hotmail)\.com$/i.test(
    String(this.estudiante.correo ?? '').trim()
  );
}

get passwordValida(): boolean {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{9,}$/.test(
    String(this.estudiante.password ?? '')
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
  this.exitoVisible = false;
  this.mensajeExito = '';

this.estudianteService.crearEstudiante(this.estudiante)
  .subscribe({
    next: (respuesta) => {

      console.log('Respuesta de la API:', respuesta);

      this.mensajeExito =
        'El estudiante y su usuario fueron creados correctamente.';
      this.exitoVisible = true;

      this.limpiarFormulario();
      this.cdr.detectChanges();
    },

  
    error: (error) => {

  console.log('ERROR API:', error);

  this.mensajeError =
    error?.error?.message ||
    'No se pudo crear el estudiante.';

  this.errorVisible = true;

  this.cdr.detectChanges();

  console.log('VISIBLE:', this.errorVisible);
  console.log('MENSAJE:', this.mensajeError);
}
  });
}

  limpiarFormulario(): void {

    this.estudiante = {
      idEstudiante: 0,
      matricula: '',
      nombre: '',
      apellido: '',
      sexo: '',
      fechaNacimiento: '',
      correo: '',
      telefono: '',
      direccion: '',
      cedula: '',
      departamento: '',
      idDepartamento: 0,
      password: '',
      estudiosAnteriores: '',
      lugarEstudiosAnteriores: '',
      nombrePadre: '',
      nombreMadre: ''
    };
  }
}