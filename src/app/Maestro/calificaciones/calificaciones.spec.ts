import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NEVER, of } from 'rxjs';

import { Calificaciones } from './calificaciones';
import { SeccionService } from '../../Services/Admin/Secciones/seccion-service';
import { EstudiantesSecciones } from '../../Services/Maestro/Secciones/estudiantes-secciones';
import { CalificacionesService } from '../../Services/Registro/Calificaciones/calificaciones-service';
import { EstudiantesSeccionesItems } from '../../../Models/Maestro/estudiantes-secciones-items';
import { GuardarCalificacionItem } from '../../../Models/Registro/Calificaciones/calificaciones-item';

describe('Calificaciones', () => {
  let component: Calificaciones;
  let fixture: ComponentFixture<Calificaciones>;
  let estudiantesRecibidos: EstudiantesSeccionesItems[];
  let calificacionesGuardadas: GuardarCalificacionItem[];

  beforeEach(async () => {
    estudiantesRecibidos = [];
    calificacionesGuardadas = [];

    await TestBed.configureTestingModule({
      imports: [Calificaciones],
      providers: [
        {
          provide: SeccionService,
          useValue: { obtenerMisSecciones: () => NEVER },
        },
        {
          provide: EstudiantesSecciones,
          useValue: { ObtenerEstudiantesSeccion: () => of(estudiantesRecibidos) },
        },
        {
          provide: CalificacionesService,
          useValue: {
            guardarCalificacion: (calificacion: GuardarCalificacionItem) => {
              calificacionesGuardadas.push(calificacion);
              return of('ok');
            },
          },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Calificaciones);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows and saves only the first grade for Música Popular', () => {
    estudiantesRecibidos = [
      {
        idInscripcion: 10,
        idEstudiante: '20',
        idDepartamento: 1,
        matricula: 'A-20',
        nombre: 'Ana',
        apellido: 'Pérez',
      },
    ];
    component.seccionSeleccionada = 3;
    component.cambiarSeccion();
    component.estudiantes[0].primeraCalificacion = 85;
    fixture.detectChanges();

    expect(component.estudiantes[0].idDepartamento).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('input[type="number"]').length).toBe(1);
    expect(fixture.nativeElement.textContent).not.toContain('2da calificación');

    component.guardarCalificaciones();

    expect(calificacionesGuardadas).toEqual([
      {
        idInscripcion: 10,
        primeraCalificacion: 85,
        segundaCalificacion: null,
      },
    ]);
  });

  it('keeps both grades and the total for Música Clásica', () => {
    component.seccionSeleccionada = 3;
    component.estudiantes = [
      {
        idInscripcion: 11,
        idEstudiante: '21',
        idDepartamento: 2,
        matricula: 'A-21',
        nombre: 'Luis',
        apellido: 'López',
        primeraCalificacion: 40,
        segundaCalificacion: 50,
      },
    ];
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('input[type="number"]').length).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('Calificación total');
    expect(fixture.nativeElement.textContent).toContain('90');
  });

  it('requires a first grade for Música Popular before saving', () => {
    component.seccionSeleccionada = 3;
    component.estudiantes = [
      {
        idInscripcion: 12,
        idEstudiante: '22',
        idDepartamento: 1,
        matricula: 'A-22',
        nombre: 'Eva',
        apellido: 'Ruiz',
        primeraCalificacion: null,
        segundaCalificacion: null,
      },
    ];

    component.guardarCalificaciones();

    expect(calificacionesGuardadas).toEqual([]);
    expect(component.modalTipo).toBe('error');
  });
});
