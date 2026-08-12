import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-seccion',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './seccion.html',
  styleUrl: './seccion.scss',
})
export class Seccion implements OnInit {
  private http = inject(HttpClient);

  ofertasAcademicas: Array<{ id: number; nombre: string }> = [];
  maestros: Array<{ id: number; nombre: string }> = [];
  horarios: Array<{ id: number; descripcion: string }> = [];
  materias: Array<{ id: number; nombre: string }> = [];
  secciones: Array<{
    id: number;
    nombre: string;
    estado: string;
    cupoMaximo: number;
  }> = [];

  selectedOfertaId: number | null = null;

  seccionForm = {
    nombre: '',
    ofertaId: null as number | null,
    maestroId: null as number | null,
    horarioId: null as number | null,
    materiaId: null as number | null,
    estado: 'Abierta',
    cupoMaximo: null as number | null,
  };

  ngOnInit(): void {
    this.cargarDatosIniciales();
  }

  cargarDatosIniciales(): void {
    this.cargarOfertasAcademicas();
    this.cargarMaestros();
    this.cargarHorarios();
    this.cargarMaterias();
  }

  cargarOfertasAcademicas(): void {
    // Reemplazar '/api/ofertas' con la ruta real de tu backend.
    this.http.get<Array<{ id: number; nombre: string }>>('/api/ofertas').subscribe({
      next: (data) => {
        this.ofertasAcademicas = data;
      },
      error: (err) => {
        console.error('Error al cargar ofertas académicas:', err);
      },
    });
  }

  cargarMaestros(): void {
    // Reemplazar '/api/maestros' con la ruta real de tu backend.
    this.http.get<Array<{ id: number; nombre: string }>>('/api/maestros').subscribe({
      next: (data) => {
        this.maestros = data;
      },
      error: (err) => {
        console.error('Error al cargar maestros:', err);
      },
    });
  }

  cargarHorarios(): void {
    // Reemplazar '/api/horarios' con la ruta real de tu backend.
    this.http.get<Array<{ id: number; descripcion: string }>>('/api/horarios').subscribe({
      next: (data) => {
        this.horarios = data;
      },
      error: (err) => {
        console.error('Error al cargar horarios:', err);
      },
    });
  }

  cargarMaterias(): void {
    // Reemplazar '/api/materias' con la ruta real de tu backend.
    this.http.get<Array<{ id: number; nombre: string }>>('/api/materias').subscribe({
      next: (data) => {
        this.materias = data;
      },
      error: (err) => {
        console.error('Error al cargar materias:', err);
      },
    });
  }

  cargarSeccionesPorOferta(ofertaId: number): void {
    // Reemplazar '/api/ofertas/{id}/secciones' con la ruta real de tu backend.
    this.http
      .get<Array<{ id: number; nombre: string; estado: string; cupoMaximo: number }>>(
        `/api/ofertas/${ofertaId}/secciones`
      )
      .subscribe({
        next: (data) => {
          this.secciones = data;
        },
        error: (err) => {
          console.error('Error al cargar secciones de la oferta:', err);
          this.secciones = [];
        },
      });
  }

  seleccionarOferta(ofertaId: number | null): void {
    this.selectedOfertaId = ofertaId;
    if (ofertaId !== null) {
      this.cargarSeccionesPorOferta(ofertaId);
    } else {
      this.secciones = [];
    }
  }

  guardarSeccion(): void {
    if (
      !this.seccionForm.nombre.trim() ||
      !this.seccionForm.ofertaId ||
      !this.seccionForm.maestroId ||
      !this.seccionForm.horarioId ||
      !this.seccionForm.materiaId ||
      !this.seccionForm.cupoMaximo
    ) {
      return;
    }

    const payload = {
      nombre: this.seccionForm.nombre.trim(),
      ofertaId: this.seccionForm.ofertaId,
      maestroId: this.seccionForm.maestroId,
      horarioId: this.seccionForm.horarioId,
      materiaId: this.seccionForm.materiaId,
      estado: this.seccionForm.estado,
      cupoMaximo: this.seccionForm.cupoMaximo,
    };

    // Reemplazar '/api/secciones' con la ruta real de tu backend.
    this.http.post('/api/secciones', payload).subscribe({
      next: () => {
        this.limpiarFormulario();
      },
      error: (err) => {
        console.error('Error al guardar la sección:', err);
      },
    });
  }

  limpiarFormulario(): void {
    this.seccionForm = {
      nombre: '',
      ofertaId: null,
      maestroId: null,
      horarioId: null,
      materiaId: null,
      estado: 'Abierta',
      cupoMaximo: null,
    };
  }
}
