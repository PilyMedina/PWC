import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MateriaItem } from '../../../Models/Admin/Materia/materia-item';
import { BuscarEstudianteItem } from '../../../Models/Registro/Estudiante/buscar-estudiante-item';
import { NotaHistoricaItem } from '../../../Models/Registro/Nota_Historica/nota-historica-item';
import { MateriaService } from '../../Services/Admin/Materia/materia-service';
import { EstudianteService } from '../../Services/Registro/Estudiante/estudiante-service';
import { NotaHistoricaService } from '../../Services/Registro/Nota_Historica/nota-historica-service';
import {RouterLink, RouterLinkActive, RouterOutlet} from "@angular/router";
@Component({
  selector: 'app-nota-historica',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nota-historica.html',
  styleUrl: './nota-historica.scss',
})
export class NotaHistorica implements OnInit {
  materias: MateriaItem[] = [];
  estudiantes: BuscarEstudianteItem[] = [];
  notas: NotaHistoricaItem[] = [];

  idMateriaNueva = '';
  idEstudianteNuevo = '';
  calificacionNueva: number | null = null;

  notaEdicionId: number | null = null;
  calificacionEditada: number | null = null;
  notaEliminarId: number | null = null;

  guardandoNueva = false;
  guardandoEdicion = false;
  eliminando = false;
  cargando = false;

  modalVisible = false;
  modalTipo: 'error' | 'success' = 'success';
  modalMensaje = '';

  constructor(
    private materiaService: MateriaService,
    private estudianteService: EstudianteService,
    private notaHistoricaService: NotaHistoricaService,
    private drf: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  // cargarDatos(): void {
  //   this.cargando = true;
  //   this.materiaService.obtenerMaterias().subscribe({
  //     next: (materias) => this.materias = materias ?? [],
  //     error: () => this.mostrarModal('error', 'No se pudieron cargar las materias.')
  //   });

  //   this.estudianteService.buscarEstudiantes('').subscribe({
  //     next: (estudiantes) => this.estudiantes = estudiantes ?? [],
  //     error: () => this.mostrarModal('error', 'No se pudieron cargar los estudiantes.')
  //   });

  //   this.cargarNotas();
  // }
  cargarDatos(): void {

  this.cargarMaterias();
  this.cargarNotas();
  this.estudianteService.obtenerTodosLosEstudiantes().subscribe({
  next: (estudiantes) => {
    this.estudiantes = estudiantes ?? [];
    console.log('Estudiantes cargados:', this.estudiantes);
    this.drf.detectChanges();
  },
  error: (error) => {
    console.error('Error al cargar estudiantes:', error);
    this.mostrarModal('error', 'No se pudieron cargar los estudiantes.');
    this.drf.detectChanges();
  }
});

}
cargarMaterias(): void {

  this.materiaService.obtenerMaterias().subscribe({

    next: (respuesta: any) => {

      console.log('Respuesta completa de materias:', respuesta);

      this.materias = this.extraerLista<MateriaItem>(respuesta);

      console.log('Materias cargadas:', this.materias);
      this.drf.detectChanges();

    },

    error: (err) => {

      console.error('Error al cargar materias:', err);

      this.mostrarModal('error', 'No se pudieron cargar las materias.');
      this.drf.detectChanges();

    }

  });

}

  // cargarNotas(): void {
  //   this.notaHistoricaService.obtenerNotasHistoricas().subscribe({
  //     next: (notas) => {
  //       this.notas = notas ?? [];
  //       this.cargando = false;
  //     },
  //     error: () => {
  //       this.cargando = false;
  //       this.mostrarModal('error', 'No se pudieron cargar las calificaciones.')
  //     }
  //   });
  // }

  cargarNotas(): void {

  this.cargando = true;

  this.notaHistoricaService.obtenerNotasHistoricas().subscribe({

    next: (respuesta: any) => {

      console.log('Respuesta completa de notas históricas:', respuesta);

      this.notas = this.extraerLista<NotaHistoricaItem>(respuesta);

      console.log('Notas históricas cargadas:', this.notas);

      this.cargando = false;
      this.drf.detectChanges();

    },

    error: (err) => {

      console.error('Error al cargar notas históricas:', err);

      this.notas = [];

      this.cargando = false;

      this.mostrarModal('error', 'No se pudieron cargar las calificaciones.');
      this.drf.detectChanges();

    }

  });

}
private extraerLista<T>(respuesta: any): T[] {

  if (Array.isArray(respuesta)) {
    return respuesta;
  }

  if (Array.isArray(respuesta?.data)) {
    return respuesta.data;
  }

  if (Array.isArray(respuesta?.Data)) {
    return respuesta.Data;
  }

  return [];

}

  guardarNuevaNota(): void {
    if (!this.idMateriaNueva || !this.idEstudianteNuevo || this.calificacionNueva === null) {
      this.mostrarModal('error', 'Complete materia, estudiante y calificación.');
      return;
    }
    if (!this.calificacionValida(this.calificacionNueva)) {
      this.mostrarModal('error', 'La calificación debe estar entre 0 y 100.');
      return;
    }

    this.guardandoNueva = true;
    this.drf.detectChanges();
    this.notaHistoricaService.crearNotaHistorica({
      idEstudiante: Number(this.idEstudianteNuevo),
      idMateria: Number(this.idMateriaNueva),
      calificacion: this.calificacionNueva
    }).subscribe({
      // next: () => {
      //   this.guardandoNueva = false;
      //   this.idMateriaNueva = '';
      //   this.idEstudianteNuevo = '';
      //   this.calificacionNueva = null;
      //   this.cargarNotas();
      //   this.mostrarModal('success', 'Calificación agregada correctamente.');
      // },
      // error: () => {
      //   this.guardandoNueva = false;
      //   this.mostrarModal('error', 'No se pudo agregar la calificación.');
      // }
      next: (respuesta) => {
  console.log('Respuesta del servidor:', respuesta);

  this.guardandoNueva = false;
  this.idMateriaNueva = '';
  this.idEstudianteNuevo = '';
  this.calificacionNueva = null;

  this.mostrarModal('success', 'Calificación agregada correctamente.');

  this.cargarNotas();
  this.drf.detectChanges();
},
error: (error) => {
  this.guardandoNueva = false;

  console.log('STATUS:', error.status);
  console.log('ERROR BODY:', error.error);
  console.log('MENSAJE:', error.message);
  console.log('URL:', error.url);

  this.mostrarModal(
    'error',
    'La petición fue marcada como fallida. Revisa la consola.'
  );
  this.drf.detectChanges();
}
    });
  }

  seleccionarNotaEdicion(): void {
    const nota = this.notas.find(item => item.id === Number(this.notaEdicionId));
    this.calificacionEditada = nota?.calificacion ?? null;
    this.drf.detectChanges();
  }

  guardarEdicion(): void {
    const notaId = this.notaEdicionId;
    const calificacion = this.calificacionEditada;

    if (!notaId || calificacion === null) {
      this.mostrarModal('error', 'Seleccione una calificación y escriba el nuevo valor.');
      return;
    }
    if (!this.calificacionValida(calificacion)) {
      this.mostrarModal('error', 'La calificación debe estar entre 0 y 100.');
      return;
    }

    const nota = this.notas.find(item => item.id === notaId);
    if (!nota) return;

    const estudiante = this.estudiantes.find(
      item => item.matricula === nota.matricula
    );

    if (!estudiante) {
      this.mostrarModal('error', 'No se encontró el estudiante de la calificación.');
      return;
    }

    this.guardandoEdicion = true;
    this.drf.detectChanges();
    this.notaHistoricaService.actualizarNotaHistorica(
      nota.id,
      {
        idEstudiante: estudiante.idEstudiante,
        idMateria: nota.idMateria,
        calificacion
      }
    ).subscribe({
      next: () => {
        this.guardandoEdicion = false;
        this.notaEdicionId = null;
        this.calificacionEditada = null;
        this.cargarNotas();
        this.mostrarModal('success', 'Calificación editada correctamente.');
        this.drf.detectChanges();
      },
      error: () => {
        this.guardandoEdicion = false;
        this.mostrarModal('error', 'No se pudo editar la calificación.');
        this.drf.detectChanges();
      }
    });
  }

  eliminarNota(): void {
    if (!this.notaEliminarId) {
      this.mostrarModal('error', 'Seleccione una calificación para eliminar.');
      return;
    }

    this.eliminando = true;
    this.drf.detectChanges();
    this.notaHistoricaService.eliminarNotaHistorica(this.notaEliminarId).subscribe({
      next: () => {
        this.eliminando = false;
        this.notaEliminarId = null;
        this.cargarNotas();
        this.mostrarModal('success', 'Calificación eliminada correctamente.');
        this.drf.detectChanges();
      },
      error: () => {
        this.eliminando = false;
        this.mostrarModal('error', 'No se pudo eliminar la calificación.');
        this.drf.detectChanges();
      }
    });
  }

  private calificacionValida(calificacion: number): boolean {
    return calificacion >= 0 && calificacion <= 100;
  }

  mostrarModal(tipo: 'error' | 'success', mensaje: string): void {
    this.modalTipo = tipo;
    this.modalMensaje = mensaje;
    this.modalVisible = true;
    this.drf.detectChanges();
  }

  cerrarModal(): void {
    this.modalVisible = false;
    this.drf.detectChanges();
  }
}
