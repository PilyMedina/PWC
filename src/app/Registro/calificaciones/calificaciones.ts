
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import {
  CalificacionesItem,
  GuardarCalificacionItem,
} from '../../../Models/Registro/Calificaciones/calificaciones-item';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';
import { PeriodoAcademicoService } from '../../Services/Admin/PeriodoAcademico/periodo-academico-service';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';
import {EstudiantesSecciones} from '../../Services/Maestro/Secciones/estudiantes-secciones';
import { CalificacionesService } from '../../Services/Registro/Calificaciones/calificaciones-service';

interface PeriodoAcademico {
  id: number | string;
  nombre: string;
}

interface OfertaAcademica {
  id: number | string;
}

@Component({
  selector: 'app-calificaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calificaciones.html',
  styleUrl: './calificaciones.scss',
})
export class Calificaciones implements OnInit {
  periodosAcademicos: PeriodoAcademico[] = [];
  ofertasAcademicas: OfertaAcademica[] = [];
  secciones: SeccionItem[] = [];
  todasLasSecciones: SeccionItem[] = [];
  estudiantes: CalificacionesItem[] = [];

  cargandoEstudiantes = false;
  guardando = false;
  error = '';

  periodoSeleccionado = '';
  ofertaSeleccionada = '';
  seccionSeleccionada = '';
  modalVisible = false;
  modalTipo: 'error' | 'success' = 'error';
  modalMensaje = '';

  constructor(
    private seccionService: SeccionService,
    private periodoAcademicoService: PeriodoAcademicoService,
    private ofertaAcademicaService: OfertaAcademicaService,
    private estudiantesSeccionesService: EstudiantesSecciones,
    private calificacionesService: CalificacionesService,
    private drf : ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarPeriodosAcademicos();
    this.cargarSecciones();
    
  }

 get ofertaActual(): number {
  const oferta = this.ofertasAcademicas.find(
    (item) => String(item.id) === String(this.ofertaSeleccionada)
  );

  return Number(oferta?.id ?? 0);
}

  get seccionActual(): string {
    const seccion = this.secciones.find(
      (item) => String(item.idSeccion) === String(this.seccionSeleccionada),
    );

    return seccion?.nombre ?? 'Seleccione una sección';
  }

  get maestroActual(): string {
    const seccion = this.secciones.find(
      (item) => String(item.idSeccion) === String(this.seccionSeleccionada),
    );

    return seccion?.maestro ?? 'Maestro por definir';
  }
 cargarOferta(periodoId: number): void {
  this.ofertaAcademicaService.obtenerPorPeriodo(periodoId).subscribe({
    next: (respuesta: any) => {
      const datos = Array.isArray(respuesta)
        ? respuesta
        : respuesta?.data;
        this.drf.detectChanges(); // Forzar la detección de cambios después de actualizar las ofertas
      if (!Array.isArray(datos)) {
        console.error('La respuesta de ofertas no contiene una lista:', respuesta);
        this.ofertasAcademicas = [];
        return;
      }

      this.ofertasAcademicas = datos.map((oferta: any) => ({
        id: oferta.idOferta ?? oferta.IdOferta ?? oferta.id ?? oferta.Id
      }));

      console.log('Ofertas del período:', this.ofertasAcademicas);
    },
    error: (error: unknown) => {
      console.error('Error al cargar ofertas académicas:', error);
      this.ofertasAcademicas = [];
    }
  });
}
  cargarPeriodosAcademicos(): void {
    this.periodoAcademicoService.obtenerPeriodos().subscribe({
      next: (respuesta: any) => {
        // Admite una lista directa o una respuesta { success, data }.
        const datos = Array.isArray(respuesta)
          ? respuesta
          : respuesta?.data;
          this.drf.detectChanges(); // Forzar la detección de cambios después de actualizar los períodos

        if (!Array.isArray(datos)) {
          console.error(
            'La respuesta de períodos no contiene una lista:',
            respuesta,
          );
          this.periodosAcademicos = [];
          return;
        }

        // Ajusta estos nombres a las propiedades reales de tu API.
        this.periodosAcademicos = datos.map((periodo: any) => ({
          id: periodo.idPeriodo ?? periodo.id ?? periodo.Id,
          nombre: periodo.nombre ?? periodo.Nombre,
        }));

        console.log(
          'Períodos académicos cargados:',
          this.periodosAcademicos,
        );
      },
      error: (error) => {
        console.error('Error al cargar períodos académicos:', error);
        this.periodosAcademicos = [];
      },
    });
  }


cambiarPeriodo(): void {
  this.ofertaSeleccionada = '';
  this.seccionSeleccionada = '';
  this.ofertasAcademicas = [];
  this.secciones = [];

  if (!this.periodoSeleccionado) {
    return;
  }

  this.cargarOferta(Number(this.periodoSeleccionado));
}

  
cambiarOferta(): void {
  this.seccionSeleccionada = '';
  this.filtrarSeccionesPorOferta();
  this.drf.detectChanges();
}


  

cargarSecciones(): void {
  this.seccionService.obtenerSeccion().subscribe({
    next: (respuesta: any) => {
      const datos = Array.isArray(respuesta)
        ? respuesta
        : respuesta?.data ?? respuesta?.$values ?? [];

      this.todasLasSecciones = datos;

      // Mostrar las secciones de la oferta seleccionada, si existe.
      this.filtrarSeccionesPorOferta();

      console.log('Todas las secciones:', this.todasLasSecciones);
    },
    error: (error: unknown) => {
      console.error('Error al obtener las secciones:', error);
      this.todasLasSecciones = [];
      this.secciones = [];
    },
  });
}

filtrarSeccionesPorOferta(): void {
  if (!this.ofertaSeleccionada) {
    this.secciones = [];
    return;
  }

  this.secciones = this.todasLasSecciones.filter(
    (seccion: any) =>
      Number(seccion.ofertaAcademica) === Number(this.ofertaSeleccionada)
  );

  console.log('Oferta seleccionada:', this.ofertaSeleccionada);
  console.log('Secciones filtradas:', this.secciones);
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

        this.estudiantes = estudiantes.map((estudiante) => ({
          idInscripcion: estudiante.idInscripcion,
          idDepartamento: estudiante.idDepartamento,
          idEstudiante: estudiante.idEstudiante,
          matricula: estudiante.matricula,
          nombre: estudiante.nombre,
          apellido: estudiante.apellido,
          primeraCalificacion: null,
          segundaCalificacion: null,
        }));

        console.log('Estudiantes para mostrar:', this.estudiantes);

        this.cargandoEstudiantes = false;
        this.drf.detectChanges();
      },

      error: (error: unknown) => {
        console.error('Error al obtener estudiantes:', error);

        this.estudiantes = [];
        this.cargandoEstudiantes = false;
        this.error = 'No se pudieron cargar los estudiantes.';

        this.drf.detectChanges();
      },
    });
}

obtenerTotal(estudiante: CalificacionesItem): number | null {
  const primera = estudiante.primeraCalificacion;
  const segunda = estudiante.segundaCalificacion;

  if (primera === null && segunda === null) {
    return null;
  }

  return (primera ?? 0) + (segunda ?? 0);
}

guardarCalificaciones(): void {
  if (this.guardando) {
    return;
  }

  if (!this.seccionSeleccionada) {
    this.mostrarModal('error', 'Selecciona una sección antes de guardar las calificaciones.');
    return;
  }

  if (!this.estudiantes.length) {
    this.mostrarModal('error', 'No hay estudiantes disponibles para registrar calificaciones.');
    return;
  }

  if (this.estudiantes.some(estudiante =>
    estudiante.primeraCalificacion === null &&
    estudiante.segundaCalificacion === null
  )) {
    this.mostrarModal('error', 'Registra al menos una calificación para cada estudiante.');
    return;
  }

  if (this.estudiantes.some(estudiante =>
    !Number.isInteger(Number(estudiante.idInscripcion)) ||
    Number(estudiante.idInscripcion) <= 0 ||
    [estudiante.primeraCalificacion, estudiante.segundaCalificacion].some(
      calificacion => calificacion !== null &&
        (!Number.isFinite(calificacion) || calificacion < 0)
    )
  )) {
    this.mostrarModal('error', 'Verifica que las inscripciones y calificaciones sean válidas.');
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
    this.drf.detectChanges();
  };

  this.estudiantes.forEach(estudiante => {
    const calificacion: GuardarCalificacionItem = {
      idInscripcion: Number(estudiante.idInscripcion),
      primeraCalificacion: estudiante.primeraCalificacion,
      segundaCalificacion: estudiante.segundaCalificacion,
    };

    this.calificacionesService.guardarCalificacion(calificacion).subscribe({
      next: () => {
        guardadas++;
        finalizarSiCorresponde();
      },
      error: (error: unknown) => {
        console.error('Error al guardar la calificación:', error);
        errores++;
        finalizarSiCorresponde();
      },
    });
  });
}

cerrarModal(): void {
  this.modalVisible = false;
  this.modalMensaje = '';
}

private mostrarModal(tipo: 'error' | 'success', mensaje: string): void {
  this.modalTipo = tipo;
  this.modalMensaje = mensaje;
  this.modalVisible = true;
}

}
