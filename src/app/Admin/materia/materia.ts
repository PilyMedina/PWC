import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface MateriaItem {
  id: number;
  nombre: string;
  codigo: string;
}

@Component({
  selector: 'app-materia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './materia.html',
  styleUrl: './materia.scss',
})
export class Materia {
  materias: MateriaItem[] = [
    { id: 1, nombre: 'Álgebra lineal', codigo: 'MAT101' },
    { id: 2, nombre: 'Cálculo diferencial', codigo: 'MAT102' },
    { id: 3, nombre: 'Fundamentos de programación', codigo: 'INF100' },
    { id: 4, nombre: 'Física básica', codigo: 'FIS110' },
    { id: 5, nombre: 'Química general', codigo: 'QUI101' },
  ];

  formMateria = {
    nombre: '',
    codigo: ''
  };

  materiaSeleccionada: number | null = null;
  prerequisitos: number[] = [];

  agregarMateria(): void {
    const nombre = this.formMateria.nombre.trim();
    const codigo = this.formMateria.codigo.trim();

    if (!nombre || !codigo) {
      return;
    }

    const nuevoId = this.materias.length ? Math.max(...this.materias.map((item) => item.id)) + 1 : 1;
    this.materias = [
      ...this.materias,
      { id: nuevoId, nombre, codigo }
    ];

    this.limpiarFormulario();
  }

  limpiarFormulario(): void {
    this.formMateria = {
      nombre: '',
      codigo: ''
    };
  }

  togglePrerequisito(id: number): void {
    this.prerequisitos = this.prerequisitos.includes(id)
      ? this.prerequisitos.filter((item) => item !== id)
      : [...this.prerequisitos, id];
  }

  guardarPrerequisitos(): void {
    if (this.materiaSeleccionada === null) {
      return;
    }

    const materia = this.materias.find((item) => item.id === this.materiaSeleccionada);
    console.log('Prerrequisitos guardados para', materia, this.prerequisitos);
  }
}

