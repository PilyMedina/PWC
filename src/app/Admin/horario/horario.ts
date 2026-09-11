import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { AulaService } from '../../Services/Admin/Aula/aula-service';
import { HorarioService } from '../../Services/Admin/Horario/horario-service';
import { AulaForm } from '../../../Models/Admin/Aula/aula-form';
import { HorarioForm } from '../../../Models/Admin/Horario/crear-horario-form';

@Component({
  selector: 'app-horario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './horario.html',
  styleUrl: './horario.scss',
})
export class Horario {
  private aulaService = inject(AulaService);
  private horarioService = inject(HorarioService);
  private cdRef = inject(ChangeDetectorRef);
  aulas: AulaForm[] = [];
  cargandoAulas = true;
  guardando = false;
  mensajeError = '';
  mensajeExito = '';
  modalVisible = false;

  readonly dias = [
    { valor: 1, etiqueta: 'Lunes' },
    { valor: 2, etiqueta: 'Martes' },
    { valor: 3, etiqueta: 'Miércoles' },
    { valor: 4, etiqueta: 'Jueves' },
    { valor: 5, etiqueta: 'Viernes' },
    { valor: 6, etiqueta: 'Sábado' },
  ];

  readonly horasInicio = this.crearHoras(8, 16);
  readonly horasSalida = this.crearHoras(10, 18);

  formHorario: HorarioForm = this.formularioInicial();

 ngOnInit(): void {
  this.obtenerAulas();
}

  obtenerAulas(): void {
  this.aulaService.obtenerAulas().subscribe({
    next: (response) => {
      this.aulas = response.data.filter((aula) => aula.estado !== 'No disponible');
      this.cargandoAulas = false;
      this.cdRef.detectChanges();
    },
    error: (error) => {
      console.error('Error al cargar aulas:', error);
      this.mostrarError('No se pudieron cargar las aulas.');
      this.cargandoAulas = false;
    },
  });
}

  get rangoHorarioValido(): boolean {
    if (!this.formHorario.horaInicio || !this.formHorario.horaFin) {
      return true;
    }

    return this.formHorario.horaInicio < this.formHorario.horaFin;
  }

  get formularioValido(): boolean {
    return (
      this.formHorario.idAula > 0 &&
      this.formHorario.diaSemana > 0 &&
      Boolean(this.formHorario.horaInicio) &&
      Boolean(this.formHorario.horaFin) &&
      this.rangoHorarioValido
    );
  }

  guardarHorario(): void {
    this.mensajeError = '';
    this.mensajeExito = '';

    if (!this.formularioValido) {
      const mensaje = this.rangoHorarioValido
        ? 'Completa todos los campos del horario.'
        : 'La hora de inicio debe ser anterior a la hora de salida.';
      this.mostrarError(mensaje);
      return;
    }

    this.guardando = true;
    this.horarioService.crearHorario(this.formHorario).subscribe({
      next: () => {
        this.mensajeExito = 'El horario se guardó correctamente.';
        this.mensajeError = '';
        
        this.modalVisible = true;
        this.formHorario = this.formularioInicial();
        this.guardando = false;
        this.cdRef.detectChanges();
      },
      error: () => {
        this.mostrarError('No se pudo guardar el horario.');
        this.guardando = false;
        this.cdRef.detectChanges();
      },
    });
  }

  cerrarModal(): void {
    this.modalVisible = false;
    this.mensajeError = '';
    this.mensajeExito = '';
  }

  private mostrarError(mensaje: string): void {
    this.mensajeError = mensaje;
    this.mensajeExito = '';
    this.modalVisible = true;
  }

  private formularioInicial(): HorarioForm {
    return { diaSemana: 0, horaInicio: '', horaFin: '', idAula: 0 };
  }

  private crearHoras(desde: number, hasta: number): Array<{ valor: string; etiqueta: string }> {
    return Array.from({ length: hasta - desde + 1 }, (_, indice) => {
      const hora = desde + indice;
      const valor = `${hora.toString().padStart(2, '0')}:00`;
      const hora12 = hora > 12 ? hora - 12 : hora;
      const periodo = hora >= 12 ? 'PM' : 'AM';

      return { valor, etiqueta: `${hora12.toString().padStart(2, '0')}:00 ${periodo}` };
    });
  }

}
