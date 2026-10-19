import { Component, OnInit } from '@angular/core';
import { PensumMateriaItem } from '../../../Models/Estudiantes/pensum-materia-item';
import { PensumMateriaService } from '../../Services/Estudiantes/pensum-materia-service';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
 
  materias: PensumMateriaItem[] = [];

  constructor(private pensumMateriaService: PensumMateriaService,
     private cdr: ChangeDetectorRef
  ) {}

  // ngOnInit(): void {
  //   this.pensumMateriaService.ObtenerMateriasPensum().subscribe((materias) => {
  //     this.materias = materias;
  //   });
  // }
  ngOnInit(): void {
  this.pensumMateriaService.ObtenerMateriasPensum().subscribe({
    next: (materias) => {
      console.log('Materias recibidas:', materias);
      this.materias = materias;
       this.cdr.detectChanges();
    },
    error: (error) => {
      console.error('Error obteniendo materias del pensum:', error);
    }
  });
}

}
