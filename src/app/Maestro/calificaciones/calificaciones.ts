import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';
import { EstudiantesSecciones } from '../../Services/Maestro/Secciones/estudiantes-secciones';
import { CalificacionesService } from '../../Services/Registro/Calificaciones/calificaciones-service';
import { GuardarCalificacionItem } from '../../../Models/Registro/Calificaciones/calificaciones-item';

const DEPARTAMENTO_MUSICA_POPULAR = 1;
const DEPARTAMENTO_MUSICA_CLASICA = 2;

interface EstudianteCalificacion {
  idInscripcion: number;
  idEstudiante: number | string;
  idDepartamento: number;
  matricula: string;
  nombre: string;
  apellido: string;
  primerCalificacion: number | null;
  segundaCalificacion: number | null;
}

@Component({
  selector: 'app-calificaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calificaciones.html',
  styleUrl: './calificaciones.scss',
})
export class Calificaciones implements OnInit {
  private seccionService = inject(SeccionService);
  private estudiantesSeccionesService = inject(EstudiantesSecciones);
  private calificacionesService = inject(CalificacionesService);
  private cdRef = inject(ChangeDetectorRef);

  secciones: SeccionItem[] = [];
  estudiantes: EstudianteCalificacion[] = [];
  seccionSeleccionada: number | string | null = null;
  cargandoSecciones = false;
  cargandoEstudiantes = false;
  guardando = false;
  error = '';
  modalVisible = false;
  modalTipo: 'error' | 'success' = 'error';
  modalMensaje = '';

  ngOnInit(): void {
    this.cargarSecciones();
  
  }

  cargarSecciones(): void {
    this.cargandoSecciones = true;
    this.error = '';

    this.seccionService.obtenerMisSecciones().subscribe({
      next: (secciones) => {
        this.secciones = secciones;
        this.cargandoSecciones = false;
        this.cdRef.detectChanges();
      },
      error: () => {
        this.secciones = [];
        this.cargandoSecciones = false;
        this.error = 'No se pudieron cargar las secciones.';
        this.cdRef.detectChanges();
      },
    });
  }
 cambiarSeccion(): void {
  this.estudiantes = [];
  this.error = '';

  if (!this.seccionSeleccionada) {
    this.cargandoEstudiantes = false;
    return;
  }

  this.cargandoEstudiantes = true;

  const idSeccion = Number(this.seccionSeleccionada);

  this.estudiantesSeccionesService
    .ObtenerEstudiantesSeccion(idSeccion)
    .subscribe({
      next: (estudiantes) => {
        console.log('Estudiantes recibidos:', estudiantes);

        // this.estudiantes = estudiantes.map((estudiante) => ({
        //   idEstudiante: estudiante.IdEstudiante,
        //   matricula: estudiante.Matricula,
        //   nombre: estudiante.Nombre,
        //   apellido: estudiante.Apellido,
        //   primeraCalificacion: null,
        //   segundaCalificacion: null,
        // }));

         this.estudiantes = estudiantes.map((estudiante) => ({
      idEstudiante: estudiante.idEstudiante,
      idInscripcion: estudiante.idInscripcion,
      idDepartamento: estudiante.idDepartamento,
      matricula: estudiante.matricula,
      nombre: estudiante.nombre,
      apellido: estudiante.apellido,
      primerCalificacion: null,
      segundaCalificacion:  null,
    }));

        this.cargandoEstudiantes = false;
        this.cdRef.detectChanges();
      },

      error: (error) => {
        console.error('Error al obtener estudiantes:', error);

        this.estudiantes = [];
        this.cargandoEstudiantes = false;
        this.error = 'No se pudieron cargar los estudiantes.';
        this.cdRef.detectChanges();
      },
      
    });
  }

  get estudiantesMusicaPopular(): EstudianteCalificacion[] {
    return this.estudiantes.filter(
      estudiante => estudiante.idDepartamento === DEPARTAMENTO_MUSICA_POPULAR
    );
  }

  get estudiantesMusicaClasica(): EstudianteCalificacion[] {
    return this.estudiantes.filter(
      estudiante => estudiante.idDepartamento === DEPARTAMENTO_MUSICA_CLASICA
    );
  }

  get estudiantesConDepartamentoDesconocido(): EstudianteCalificacion[] {
    return this.estudiantes.filter(
      estudiante =>
        estudiante.idDepartamento !== DEPARTAMENTO_MUSICA_POPULAR &&
        estudiante.idDepartamento !== DEPARTAMENTO_MUSICA_CLASICA
    );
  }

 obtenerTotal(estudiante: EstudianteCalificacion): number | null {
  const primera = estudiante.primerCalificacion;
  const segunda = estudiante.segundaCalificacion;

  // Si no hay ninguna calificación todavía
  if (primera === null && segunda === null) {
    return null;
  }

  // Si solamente existe la primera
  if (primera !== null && segunda === null) {
    return primera;
  }

  // Si solamente existe la segunda
  if (primera === null && segunda !== null) {
    return segunda;
  }

  // Si existen ambas
  return primera! + segunda!;
}


guardarCalificaciones(): void {

if (this.guardando) {
  return;
}

if (!this.seccionSeleccionada) {
    this.mostrarModal(
      'error',
      'Selecciona una sección antes de guardar las calificaciones.'
    );
    return;
  }

  if (!this.estudiantes.length) {
    this.mostrarModal(
      'error',
      'No hay estudiantes disponibles para registrar calificaciones.'
    );
    return;
  }

  if (this.estudiantesConDepartamentoDesconocido.length) {
    this.mostrarModal(
      'error',
      'No se pueden registrar calificaciones: hay estudiantes con un departamento no reconocido.'
    );
    return;
  }

  if (this.estudiantes.some(estudiante =>
    estudiante.idDepartamento === DEPARTAMENTO_MUSICA_POPULAR
      ? estudiante.primerCalificacion === null
      : estudiante.primerCalificacion === null &&
        estudiante.segundaCalificacion === null
  )) {
    this.mostrarModal(
      'error',
      'Registra la primera calificación para cada estudiante de Música Popular y al menos una calificación para cada estudiante de Música Clásica.'
    );
    return;
  }

  if (this.estudiantes.some(estudiante =>
    !Number.isInteger(Number(estudiante.idInscripcion)) ||
    Number(estudiante.idInscripcion) <= 0 ||
    [
      estudiante.primerCalificacion,
      ...(estudiante.idDepartamento === DEPARTAMENTO_MUSICA_POPULAR
        ? []
        : [estudiante.segundaCalificacion]),
    ].some(
      calificacion => calificacion !== null &&
        (!Number.isFinite(calificacion) || calificacion < 0)
    )
  )) {
    this.mostrarModal(
      'error',
      'Verifica que las inscripciones y calificaciones sean válidas.'
    );
    return;
  }

  this.guardando = true;

  let guardadas = 0;
  let errores = 0;
  const total = this.estudiantes.length;
  const finalizarSiCorresponde = (): void => {
    if (guardadas + errores !== total) {
      return;
    }

    this.guardando = false;
    this.mostrarModal(
      errores === 0 ? 'success' : 'error',
      errores === 0
        ? 'Calificaciones guardadas correctamente.'
        : `No se pudieron guardar ${errores} de ${total} calificaciones.`
    );
    this.cdRef.detectChanges();
  };

  this.estudiantes.forEach(estudiante => {
    const calificacion: GuardarCalificacionItem = {
  idInscripcion: Number(estudiante.idInscripcion),

  // El backend espera "primerCalificacion"
  primeraCalificacion: Number(estudiante.primerCalificacion),

  // Popular: segunda nota automática en 0
  // Clásica: se envía la nota introducida por el maestro
  segundaCalificacion:
    estudiante.idDepartamento === DEPARTAMENTO_MUSICA_POPULAR
      ? 0
      : Number(estudiante.segundaCalificacion),
};

    this.calificacionesService.guardarCalificacion(calificacion).subscribe({
      next: () => {
        guardadas++;
        finalizarSiCorresponde();
      },
     error: (error: any) => {
  console.error('Status:', error.status);
  console.error('Mensaje del backend:', error.error);
  console.error('Error completo:', error);

  errores++;
  finalizarSiCorresponde();
}
    });
  });
}


cerrarModal(): void {
  this.modalVisible = false;
  this.modalMensaje = '';
}


private mostrarModal(
  tipo: 'error' | 'success',
  mensaje: string
): void {
  this.modalTipo = tipo;
  this.modalMensaje = mensaje;
  this.modalVisible = true;
}
}