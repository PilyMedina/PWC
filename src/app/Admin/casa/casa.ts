import { Component, inject, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { OfertaItem } from '../../../Models/Admin/OfertaAcademica/oferta-item';
import { OfertaAcademicaService } from '../../Services/Admin/Ofertas/oferta-academica-service';

@Component({
  selector: 'app-casa',
  templateUrl: './casa.html',
  styleUrl: './casa.scss',
})
export class Casa implements OnInit {
  private ofertaAcademicaService = inject(OfertaAcademicaService);

  ofertaActiva: OfertaItem | null = null;
  cargandoOferta = true;
  mensajeError = '';

  ngOnInit(): void {
    this.ofertaAcademicaService.obtenerOfertaActiva().subscribe({
      next: (oferta) => {
        this.ofertaActiva = oferta?.activa ? oferta : null;
        this.cargandoOferta = false;
      },
      error: (error: HttpErrorResponse) => {
        this.cargandoOferta = false;
        if (error.status === 404) {
          this.ofertaActiva = null;
          return;
        }

        console.error('Error al obtener la oferta académica activa:', error);
        this.mensajeError = 'No se pudo consultar la oferta académica activa.';
      },
    });
  }
}
