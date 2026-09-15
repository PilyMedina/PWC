import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { SeccionItem } from '../../../Models/Admin/Secciones/seccion-item';

@Component({
  selector: 'app-secciones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './secciones.html',
  styleUrl: './secciones.scss',
})
export class Secciones implements OnInit {
  private seccionService = inject(SeccionService);
  private cdRef = inject(ChangeDetectorRef);

  secciones: SeccionItem[] = [];
  cargando = false;
  error = '';

  ngOnInit(): void {
    this.cargarSecciones();
  }

  cargarSecciones(): void {
    this.cargando = true;
    this.error = '';

    this.seccionService.obtenerMisSecciones().subscribe({
      next: (secciones) => {
        this.secciones = secciones;
        this.cargando = false;
        this.cdRef.detectChanges();
      },
      error: () => {
        this.secciones = [];
        this.cargando = false;
        this.error = 'No se pudieron cargar las secciones.';
        this.cdRef.detectChanges();
      },
    });
  }

}
