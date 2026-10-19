import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EstudianteService } from '../../Services/Registro/Estudiante/estudiante-service';
import { inject } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ActualizarEstudiantes } from '../../../Models/Registro/Estudiante/actualizar-estudiante';
import { EstudianteForm } from '../../../Models/Registro/Estudiante/estudiante-form';
@Component({
  selector: 'app-editar-estudiantes',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './editar-estudiantes.html',
  styleUrl: './editar-estudiantes.scss',
})
export class EditarEstudiantes {

   private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private estudianteService = inject(EstudianteService);
  private cdr = inject(ChangeDetectorRef);

  idEstudiante = 0;
  cargando = false;
  guardando = false;
  mensajeError = '';
  mensajeExito = '';

  estudianteForm = this.fb.group({
    idEstudiante: [0],
    matricula: ['', Validators.required],
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    sexo: ['', Validators.required],
    fechaNacimiento: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email]],
    telefono: ['', Validators.required],
    direccion: ['', Validators.required],
    idDepartamento:  [null as number | null],
    cedula: ['', Validators.required],
    departamento: ['', Validators.required],
    estudiosAnteriores: [''],
    lugarEstudiosAnteriores: [''],
    nombrePadre: [''],
    nombreMadre: ['']
  });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isSafeInteger(id) || id <= 0) {
      this.mensajeError = 'El ID del estudiante no es válido.';
      return;
    }

    this.idEstudiante = id;
    this.cargarEstudiante(id);
  }

  cerrarModal(): void {
    this.mensajeError = '';
    this.mensajeExito = '';
  }

  cargarEstudiante(id: number): void {
    this.cargando = true;
    this.mensajeError = '';

    this.estudianteService.obtenerEstudiantePorId(id).subscribe({
      next: (estudiante: EstudianteForm) => {
        this.estudianteForm.patchValue({
          idEstudiante: estudiante.idEstudiante,
          matricula: estudiante.matricula,
          nombre: estudiante.nombre,
          apellido: estudiante.apellido,
          sexo: estudiante.sexo,
          fechaNacimiento: estudiante.fechaNacimiento?.substring(0, 10),
          correo: estudiante.correo,
          telefono: estudiante.telefono,
          direccion: estudiante.direccion,
          cedula: estudiante.cedula,
          departamento: estudiante.departamento,
          idDepartamento: estudiante.idDepartamento,
          estudiosAnteriores: estudiante.estudiosAnteriores,
          lugarEstudiosAnteriores: estudiante.lugarEstudiosAnteriores,
          nombrePadre: estudiante.nombrePadre,
          nombreMadre: estudiante.nombreMadre
          
        });
         console.log('Estudiante recibido del GET:', estudiante);
     console.log('ID del departamento:', estudiante.idDepartamento);

        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar el estudiante:', error);
        this.mensajeError = 'No se pudieron cargar los datos del estudiante.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  guardarCambios(): void {
    if (this.estudianteForm.invalid) {
      this.estudianteForm.markAllAsTouched();
      this.mensajeError = 'Revisa los campos obligatorios antes de guardar.';
      return;
    }

    this.guardando = true;
    this.mensajeError = '';
    this.mensajeExito = '';

    const valores = this.estudianteForm.getRawValue();

    const dto: ActualizarEstudiantes = {
      idEstudiante: this.idEstudiante,
      matricula: valores.matricula ?? '',
      nombre: valores.nombre ?? '',
      apellido: valores.apellido ?? '',
      sexo: valores.sexo ?? '',
      fechaNacimiento: valores.fechaNacimiento ?? '',
      correo: valores.correo ?? '',
      telefono: valores.telefono ?? '',
      direccion: valores.direccion ?? '',
      cedula: valores.cedula ?? '',
      departamento: valores.departamento ?? '',
      idDepartamento: Number(valores.idDepartamento),
      estudiosAnteriores: valores.estudiosAnteriores ?? '',
      lugarEstudiosAnteriores: valores.lugarEstudiosAnteriores ?? '',
      nombrePadre: valores.nombrePadre ?? '',
      nombreMadre: valores.nombreMadre ?? ''
    };

    this.estudianteService.actualizarEstudiante(this.idEstudiante, dto)
      .subscribe({
        next: () => {
          this.mensajeExito = 'Estudiante actualizado correctamente.';
          this.guardando = false;
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('Error al actualizar el estudiante:', error);
          this.mensajeError =
            error.error?.title ??
            error.error?.message ??
            'No se pudo actualizar el estudiante.';
          this.guardando = false;
          this.cdr.detectChanges();
        }
      });
  }

  

}
