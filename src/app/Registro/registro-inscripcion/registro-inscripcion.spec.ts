import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { EstudianteService } from '../../Services/Registro/Estudiante/estudiante-service';
import { RegistroInscripcionService } from '../../Services/Registro/Inscripcion/registro-inscripcion-service';

import { RegistroInscripcion } from './registro-inscripcion';

describe('RegistroInscripcion', () => {
  let component: RegistroInscripcion;
  let fixture: ComponentFixture<RegistroInscripcion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroInscripcion],
      providers: [
        {
          provide: EstudianteService,
          useValue: { buscarEstudiantes: () => of([]) },
        },
        {
          provide: RegistroInscripcionService,
          useValue: {
            obtenerMateriasEstudiante: () =>
              of({ idEstudiante: 1, matricula: '', departamento: '', materias: [] }),
            seleccionarMateria: () => of({ mensaje: '' }),
            retirarMateria: () => of({ mensaje: '' }),
          },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistroInscripcion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
