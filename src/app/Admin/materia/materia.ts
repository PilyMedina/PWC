import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MateriaService } from '../../Services/Admin/Materia/materia-service';
import { inject } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import {MateriaForm} from '../../../Models/Admin/Materia/materia-form';
import {MateriaItem} from '../../../Models/Admin/Materia/materia-item';
import { Prerrequisito } from '../prerrequisito/prerrequisito';
import { PensumMateria } from '../pensum-materia/pensum-materia';
@Component({
  selector: 'app-materia',
  standalone: true,
  imports: [CommonModule, FormsModule, Prerrequisito, PensumMateria],
  templateUrl: './materia.html',
  styleUrl: './materia.scss',
})
export class Materia {

  private materiaService = inject(MateriaService);
  private cdr = inject(ChangeDetectorRef);

  errorVisible = false;
  mensajeError = '';
  exitoVisible = false;
  mensajeExito= '';
  materias: MateriaItem[] = [];

  materia= {
    nombre : '',
    codigo : ''
  };

  get camposCompletos(): boolean{
    return Object.values(this.materia).every((valor) => String(valor).trim() !== '');
  }

  get nombreDuplicado(): boolean{
    const nombre = this.materia.nombre.trim().toLowerCase();

    if(!nombre)
    {
      return false;
    }

    return this.materias.some(
      (materia) => materia.nombre.trim().toLowerCase() === nombre,
    );
  }

  get codigoDuplicado(): boolean{
    const codigo = this.materia.codigo.trim().toLowerCase();

    if(!codigo)
    {
      return false;
    }

    return this.materias.some(
      (materia) => materia.codigo.trim().toLowerCase() === codigo,
    );
  }

   get formularioListo(): boolean {
    return this.camposCompletos && this.camposCompletos;
  }

  guardarMateria(): void{
    if(!this.formularioListo)
    {
      return;
    }
    
    this.errorVisible = false;
    this.mensajeError = '';
    this.exitoVisible = false;
    this.mensajeExito = '';

    this.materiaService.crearMateria(this.materia)
    .subscribe({
      next:(respuesta)=>{
        console.log('Respuesta de la API', respuesta);

        this.mensajeExito = 'La materia fue creadacorrectamente';
        this.exitoVisible = true;
        this.cdr.detectChanges();
        this.limpiarFormulario();
      },
      error: (error) => {
      console.log('ERROR API:' ,error);

      this.mensajeError= 
      error?.error?.message ||
      'Ya existe esa materia';

      this.errorVisible = true;

      this.cdr.detectChanges();

      console.log('VISIBLE:', this.errorVisible)
      console.log('MENSAJE:', this.mensajeError)
      }
      

    })
  }
     limpiarFormulario(): void {
      this.materia = {
        nombre: '',
        codigo: ''
      };
        
  }

     @HostListener('document:keydown.escape')
     cerrarModal(): void {
       this.errorVisible = false;
       this.mensajeError = '';
       this.exitoVisible = false;
       this.mensajeExito = '';
     }

}

