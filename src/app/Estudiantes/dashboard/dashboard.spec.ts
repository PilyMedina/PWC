import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Dashboard } from './dashboard';
import { PensumMateriaService } from '../../Services/Estudiantes/pensum-materia-service';
import { CalificacionesService } from '../../Services/Registro/Calificaciones/calificaciones-service';
import { NotaHistoricaService } from '../../Services/Registro/Nota_Historica/nota-historica-service';
import { Departamento } from '../../Services/Generales/departamento';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;
  let idEstudianteConsultado: number | undefined;
  const materias = [
    { idPensunMateria: 1, idPensum: 1, idMateria: 1, nombreMateria: 'Matemáticas Básicas' },
    { idPensunMateria: 2, idPensum: 1, idMateria: 2, nombreMateria: 'Comunicación' },
  ];

  beforeEach(async () => {
    idEstudianteConsultado = undefined;
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        {
          provide: PensumMateriaService,
          useValue: { ObtenerMateriasPensum: () => of(materias) },
        },
        {
          provide: Departamento,
          useValue: {
            ObtenerDepartamentos: () =>
              of([{ id: 1, nombre: 'Canto', descripcion: '', modalidad: '' }]),
          },
        },
        {
          provide: CalificacionesService,
          useValue: {
            obtenerTodasMisCalificaciones: () => of([
              {
                idInscripcion: 10,
                idEstudiante: 25,
                idDepartamento: 1,
                matricula: 'A001',
                nombre: 'Ana',
                apellido: 'Pérez',
                primeraCalificacion: 80,
                segundaCalificacion: 10,
                nombreMateria: 'Matemáticas Básicas'
              }
            ])
          },
        },
        {
          provide: NotaHistoricaService,
          useValue: {
            obtenerPorEstudiante: (idEstudiante: number) => {
              idEstudianteConsultado = idEstudiante;
              return of([
                { id: 20, idMateria: 2, nombreMateria: 'Comunicación', calificacion: 90,
                  fechaRegistro: '', matricula: '', nombreEstudiante: 'Ana', apellidoEstudiante: 'Pérez' }
              ]);
            }
          },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra el nombre de cada materia en una fila', () => {
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');

    expect(rows.length).toBe(2);
    expect(rows[0].textContent.trim()).toBe('Matemáticas Básicas');
    expect(rows[1].textContent.trim()).toBe('Comunicación');
  });

  it('muestra el departamento del estudiante en el encabezado', () => {
    const titulo = fixture.nativeElement.querySelector('.dashboard-header h1');

    expect(titulo.textContent.trim()).toBe('Canto');
  });

  it('no compara ni resalta materias del pensum', () => {
    const rows = fixture.nativeElement.querySelectorAll('.pensum-table tbody tr');

    expect(rows[0].classList).not.toContain('materia-aprobada');
    expect(rows[1].classList).not.toContain('materia-aprobada');
  });

  it('muestra las calificaciones actuales e históricas en su tarjeta', () => {
    const rows = fixture.nativeElement.querySelectorAll('.historica-table tbody tr');

    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('Matemáticas Básicas');
    expect(rows[1].textContent).toContain('Comunicación');
  });

  it('consulta el historial usando el idEstudiante devuelto por sus calificaciones', () => {
    expect(idEstudianteConsultado).toBe(25);
  });
});
