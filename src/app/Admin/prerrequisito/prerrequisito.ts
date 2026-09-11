import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { PrerrequisitoService } from '../../Services/Admin/Prerrequisitos/prerrequisito-service';
import { MateriaService } from '../../Services/Admin/Materia/materia-service';
import { MateriaItem } from '../../../Models/Admin/Materia/materia-item';
import { PrerrequisitoForm } from '../../../Models/Admin/Prerrequisito/prerrequisito-form';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-prerrequisito',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prerrequisito.html',
  styleUrl: './prerrequisito.scss',
})
export class Prerrequisito {

  private materiaService = inject(MateriaService);
  private prerrequisitoService = inject(PrerrequisitoService);

  materias : MateriaItem[] = [];

  materiaSeleccionada: number | null = null;

  prerrequisitos: number[] = [];

  ngOnInit(): void {
    this.cargarMaterias();
  }

  cargarMaterias(): void{

    this.materiaService.obtenerMaterias().subscribe({
      next:(respuesta) => {
        this.materias = respuesta;

        console.log("Materias cargadas:", this.materias);
      },
      error: (error) =>{
        console.error('Error al cargar las materias:', error);
      }
    })
  }

  seleccionarMateria(idMateria: number): void{
    this.materiaSeleccionada = idMateria;
    this.prerrequisitos = [];

    console.log('Materia Seleccionada:' ,idMateria);
  }

  togglePrerrequisito(idMateria: number): void{

    if(idMateria === this.materiaSeleccionada){
      return;
    }

    if(this.prerrequisitos.includes(idMateria)){
      this.prerrequisitos = this.prerrequisitos.filter(id => id !== idMateria)
    }
    else{
      this.prerrequisitos =[...this.prerrequisitos, idMateria]
    }
  }
  esPrerrequisito(idMateria: number): boolean{
    return this.prerrequisitos.includes(idMateria);
  }

  guardarPrerrequisitos(): void{
    if(this.materiaSeleccionada === null){
      return;
    }

    if(this.prerrequisitos.length === 0){
      console.log(
        'No se seleccionaro prerrquisitos'
      )
      return;
    }

     this.prerrequisitos.forEach(
      (idMateriaRequerida) => {

        const prerrequisito: PrerrequisitoForm = {

          idMateria:
            this.materiaSeleccionada!,

          idMateriaRequerida:
            idMateriaRequerida

        };

        console.log(
          'Enviando:',
          prerrequisito
        );
         this.prerrequisitoService
          .guardarPrerrequisito(prerrequisito)
          .subscribe({

            next: (respuesta) => {

              console.log(
                'Prerrequisito guardado:',
                respuesta
              );

            },

            error: (error) => {

              console.error(
                'Error al guardar prerrequisito:',
                error
              );
            }
        });

      }
    );
  }


}
