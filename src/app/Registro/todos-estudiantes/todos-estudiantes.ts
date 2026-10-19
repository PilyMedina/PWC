import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {inject} from '@angular/core';
import { EstudianteService } from '../../Services/Registro/Estudiante/estudiante-service';
import { BuscarEstudianteItem } from '../../../Models/Registro/Estudiante/buscar-estudiante-item';
import { ChangeDetectorRef } from '@angular/core';
import { VerEstudiante } from '../ver-estudiante/ver-estudiante';
interface Estudiante {
  matricula: string;
  nombre: string;
  apellido: string;
  cedula: string;
  correo: string;
  telefono: string;
}

@Component({
  selector: 'app-todos-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, VerEstudiante],
  templateUrl: './todos-estudiantes.html',
  styleUrl: './todos-estudiantes.scss',
})
export class TodosEstudiantes {
  filtroAplicado = '';
  seleccionados = new Set<string>();

     private estudianteService = inject(EstudianteService);
     private cdr = inject(ChangeDetectorRef);

  filtro = '';

  estudiantes : BuscarEstudianteItem[] = [];
  estudianteSeleccionadoId: number | null = null;

  verEstudiante(idEstudiante: number): void {
    this.estudianteSeleccionadoId = idEstudiante;
  }

  cerrarDetalleEstudiante(): void {
    this.estudianteSeleccionadoId = null;
  }

  

  buscar(): void {

    const texto = this.filtro.trim();

    if (!texto) {
      this.estudiantes = [];
      return;
    }

    this.estudianteService.buscarEstudiantes(texto).subscribe({
      next: (resultado) => {
        this.estudiantes = resultado;
        this.cdr.detectChanges()
      },
      error: (error) => {
        console.error('Error al buscar estudiantes:', error);
        this.estudiantes = [];
      }
    });
  }

  get todosSeleccionados(): boolean {
    return (
      this.estudiantes.length > 0 &&
      this.estudiantes.every((estudiante) => this.seleccionados.has(estudiante.matricula))
    );
  }

 
  seleccionarTodos(): void {
    if (this.todosSeleccionados) {
      this.estudiantes.forEach((estudiante) => this.seleccionados.delete(estudiante.matricula));
      return;
    }

    this.estudiantes.forEach((estudiante) => this.seleccionados.add(estudiante.matricula));
  }

  alternarSeleccion(estudiante: Estudiante): void {
    if (this.seleccionados.has(estudiante.matricula)) {
      this.seleccionados.delete(estudiante.matricula);
    } else {
      this.seleccionados.add(estudiante.matricula);
    }
  }

  estaSeleccionado(estudiante: Estudiante): boolean {
    return this.seleccionados.has(estudiante.matricula);
  }

  exportarExcel(): void {
    const datos = this.estudiantesParaExportar;
    const encabezados = ['Matrícula', 'Nombre', 'Apellido', 'Cédula', 'Correo', 'Teléfono'];
    const filas = datos.map((estudiante) => [
      estudiante.matricula,
      estudiante.nombre,
      estudiante.apellido,
      estudiante.cedula,
      estudiante.correo,
      estudiante.telefono,
    ]);
    const csv = [encabezados, ...filas]
      .map((fila) => fila.map((valor) => `"${valor.replace(/"/g, '""')}"`).join(';'))
      .join('\n');

    this.descargarArchivo(`estudiantes-${new Date().toISOString().slice(0, 10)}.csv`, `\ufeff${csv}`, 'text/csv;charset=utf-8;');
  }

  exportarEstudiantes(formato: 'pdf' | 'word'): void {
    const contenido = this.estudiantesParaExportar.map((estudiante) => this.contenidoFicha(estudiante)).join('<hr>');

    if (formato === 'word') {
      this.descargarArchivo('estudiantes.doc', `<html><body>${contenido}</body></html>`, 'application/msword');
      return;
    }

    const ventana = window.open('', '_blank', 'width=760,height=600');
    ventana?.document.write(`<html><head><title>Listado de estudiantes</title></head><body>${contenido}</body></html>`);
    ventana?.document.close();
    ventana?.focus();
    ventana?.print();
  }

  exportarFicha(estudiante: Estudiante, formato: 'pdf' | 'word'): void {
    const contenido = this.contenidoFicha(estudiante);

    if (formato === 'word') {
      this.descargarArchivo(`ficha-${estudiante.matricula}.doc`, `<html><body>${contenido}</body></html>`, 'application/msword');
      return;
    }

    const ventana = window.open('', '_blank', 'width=760,height=600');
    ventana?.document.write(`<html><head><title>Ficha ${estudiante.matricula}</title></head><body>${contenido}</body></html>`);
    ventana?.document.close();
    ventana?.focus();
    ventana?.print();
  }

  private get estudiantesParaExportar(): Estudiante[] {
    const seleccionados = this.estudiantes.filter((estudiante) => this.seleccionados.has(estudiante.matricula));
    return seleccionados.length ? seleccionados : this.estudiantes;
  }

  private contenidoFicha(estudiante: Estudiante): string {
    return `<h1>Ficha del estudiante</h1><p><strong>Nombre:</strong> ${estudiante.nombre} ${estudiante.apellido}</p><p><strong>Matrícula:</strong> ${estudiante.matricula}</p><p><strong>Cédula:</strong> ${estudiante.cedula}</p><p><strong>Correo:</strong> ${estudiante.correo}</p><p><strong>Teléfono:</strong> ${estudiante.telefono}</p>`;
  }

  private descargarArchivo(nombre: string, contenido: string, tipo: string): void {
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(new Blob([contenido], { type: tipo }));
    enlace.download = nombre;
    enlace.click();
    URL.revokeObjectURL(enlace.href);
  }

}
