import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';
import { OfertaItem } from '../../../Models/Admin/OfertaAcademica/oferta-item';
@Component({
  selector: 'app-seccion',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './seccion.html',
  styleUrl: './seccion.scss',
})
export class Seccion implements OnInit {
  private http = inject(HttpClient);

 ofertas: OfertaItem[] = [];
 cargando: boolean = true;
  errorMensaje: string = '';

  constructor(private ofertaAcademicaService: OfertaAcademicaService) {}

 
  ngOnInit(): void {
    this.cargarDatosIniciales();
    this.cargarOfertaAcademica();
  }

  cargarDatosIniciales(): void {
    this.cargarOfertaAcademica();
   
  }

  cargarOfertaAcademica(): void {
    this.ofertaAcademicaService.obteneroferta().subscribe({
      next: (data) => {
        this.ofertas = data;
        this.cargando = false;
      },
      error: (error) => {
        this.errorMensaje = 'Hubo un error al cargar sus ofertas';
        this.cargando = false;
        console.error('Error: ', error);
      },
    });
  }
}
 