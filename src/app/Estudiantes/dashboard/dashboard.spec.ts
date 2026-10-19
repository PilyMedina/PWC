import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Dashboard } from './dashboard';
import { PensumMateriaService } from '../../Services/Estudiantes/pensum-materia-service';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;
  const materias = [
    { idPensunMateria: 1, idPensum: 1, idMateria: 1, nombreMateria: 'Matemáticas Básicas' },
    { idPensunMateria: 2, idPensum: 1, idMateria: 2, nombreMateria: 'Comunicación' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        {
          provide: PensumMateriaService,
          useValue: { ObtenerMateriasPensum: () => of(materias) },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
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
});
