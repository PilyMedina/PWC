import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';

import { EstudiantesSecciones } from '../../Services/Maestro/Secciones/estudiantes-secciones';

import { EstadoAsistenciaItem } from '../../../Models/Maestro/estado-asistencia-item';

import { AsistenciaService } from '../../Services/Maestro/Asistencia/asistencia-service';
import { AsistenciaItem } from '../../../Models/Maestro/asistencia-item';


@Component({
  selector: 'app-asistencia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistencia.html',
  styleUrl: './asistencia.scss',
})
export class Asistencia implements OnInit {

  private seccionService = inject(SeccionService);
  private estudiantesSeccionesService = inject(EstudiantesSecciones);
  private asistenciaService = inject(AsistenciaService);
  private cdRef = inject(ChangeDetectorRef);


  // Estados disponibles para la asistencia
  estadosAsistencia: EstadoAsistenciaItem[] = [
    {
      id: 1,
      nombre: 'Presente'
    },
    {
      id: 2,
      nombre: 'Ausente'
    }
  ];


  // Secciones del maestro
  secciones: SeccionItem[] = [];

  // Estudiantes de la sección seleccionada
  estudiantes: any[] = [];


  // Sección seleccionada
  seccionSeleccionada: number | null = null;

  // Fecha actual
  fecha = this.obtenerFechaActual();


  cargandoSecciones = false;
  cargandoEstudiantes = false;
  guardando = false;

  error = '';


  // Modal
  modalVisible = false;
  modalTipo: 'error' | 'success' = 'error';
  modalMensaje = '';


  ngOnInit(): void {
    this.cargarSecciones();
  }


  // =========================================================
  // CARGAR SECCIONES DEL MAESTRO
  // =========================================================

  cargarSecciones(): void {

    this.cargandoSecciones = true;
    this.error = '';

    this.seccionService.obtenerMisSecciones().subscribe({

      next: (secciones) => {

        this.secciones = secciones;

        this.cargandoSecciones = false;

        this.cdRef.detectChanges();
      },

      error: (error) => {

        console.error('Error al cargar las secciones:', error);

        this.secciones = [];

        this.cargandoSecciones = false;

        this.error = 'No se pudieron cargar las secciones.';

        this.cdRef.detectChanges();
      },

    });
  }


  // =========================================================
  // CAMBIAR DE SECCIÓN
  // =========================================================

  cambiarSeccion(): void {

    // Limpiamos los estudiantes anteriores
    this.estudiantes = [];

    this.error = '';

    // Si no seleccionó sección
    if (!this.seccionSeleccionada) {

      this.cargandoEstudiantes = false;

      return;
    }


    this.cargandoEstudiantes = true;


    this.estudiantesSeccionesService
      .ObtenerEstudiantesSeccion(this.seccionSeleccionada)
      .subscribe({

        next: (estudiantes) => {

          console.log('Estudiantes de la sección:', estudiantes);


          /*
           * Agregamos estadoId = null a cada estudiante.
           *
           * Esto permite que en el HTML cada estudiante
           * pueda seleccionar Presente o Ausente.
           *
           * NO necesitamos crear otra interfaz.
           */

          this.estudiantes = estudiantes.map((estudiante: any) => ({

            ...estudiante,

            estadoId: null

          }));


          this.cargandoEstudiantes = false;

          this.cdRef.detectChanges();
        },


        error: (error) => {

          console.error(
            'Error al cargar los estudiantes:',
            error
          );

          this.estudiantes = [];

          this.cargandoEstudiantes = false;

          this.error =
            'No se pudieron cargar los estudiantes.';

          this.cdRef.detectChanges();
        },

      });
  }


  // =========================================================
  // GUARDAR ASISTENCIA
  // =========================================================

  guardarAsistencia(): void {

    // -------------------------------------------------------
    // Validar sección
    // -------------------------------------------------------

    if (!this.seccionSeleccionada) {

      this.mostrarModal(
        'error',
        'Debe seleccionar una sección.'
      );

      return;
    }


    // -------------------------------------------------------
    // Validar fecha
    // -------------------------------------------------------

    if (!this.fecha) {

      this.mostrarModal(
        'error',
        'Selecciona una fecha para guardar la asistencia.'
      );

      return;
    }


    // -------------------------------------------------------
    // Validar estudiantes
    // -------------------------------------------------------

    if (!this.estudiantes.length) {

      this.mostrarModal(
        'error',
        'No hay estudiantes disponibles para registrar la asistencia.'
      );

      return;
    }


    // -------------------------------------------------------
    // Verificar que todos tengan un estado
    // -------------------------------------------------------

    const faltaEstado = this.estudiantes.some(
      (estudiante) =>
        estudiante.estadoId === null ||
        estudiante.estadoId === undefined
    );


    if (faltaEstado) {

      this.mostrarModal(
        'error',
        'Selecciona Presente o Ausente para cada estudiante.'
      );

      return;
    }


    this.guardando = true;


    // -------------------------------------------------------
    // Guardar asistencia de cada estudiante
    // -------------------------------------------------------

    let guardados = 0;

    let errores = 0;


    this.estudiantes.forEach((estudiante) => {


      const asistencia: AsistenciaItem = {

        idInscripcion: Number(
          estudiante.idInscripcion
        ),

        fecha: this.fecha,

        idEstadoAsistencia: Number(
          estudiante.estadoId
        )

      };


      console.log(
        'Enviando asistencia:',
        asistencia
      );


      this.asistenciaService
        .registrarAsistencia(asistencia)
        .subscribe({

          next: (respuesta) => {

            console.log(
              'Asistencia guardada:',
              respuesta
            );


            guardados++;


            // Cuando todos terminaron
            if (guardados + errores === this.estudiantes.length) {

              this.guardando = false;


              if (errores === 0) {

                this.mostrarModal(
                  'success',
                  'Asistencia guardada correctamente.'
                );

              } else {

                this.mostrarModal(
                  'error',
                  'Algunas asistencias no pudieron guardarse.'
                );

              }


              this.cdRef.detectChanges();
            }
          },


          error: (error) => {

            console.error(
              'Error al guardar asistencia:',
              error
            );


            errores++;


            // Cuando todos terminaron
            if (guardados + errores === this.estudiantes.length) {

              this.guardando = false;


              this.mostrarModal(
                'error',
                'No se pudieron guardar todas las asistencias.'
              );


              this.cdRef.detectChanges();
            }
          }

        });

    });

  }


  // =========================================================
  // CERRAR MODAL
  // =========================================================

  cerrarModal(): void {

    this.modalVisible = false;

    this.modalMensaje = '';
  }


  // =========================================================
  // MOSTRAR MODAL
  // =========================================================

  private mostrarModal(
    tipo: 'error' | 'success',
    mensaje: string
  ): void {

    this.modalTipo = tipo;

    this.modalMensaje = mensaje;

    this.modalVisible = true;
  }


  // =========================================================
  // FECHA ACTUAL
  // =========================================================

  private obtenerFechaActual(): string {

    const hoy = new Date();

    const mes = String(
      hoy.getMonth() + 1
    ).padStart(2, '0');

    const dia = String(
      hoy.getDate()
    ).padStart(2, '0');


    return `${hoy.getFullYear()}-${mes}-${dia}`;
  }

}