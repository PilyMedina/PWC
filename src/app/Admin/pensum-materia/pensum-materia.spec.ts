import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MateriaItem } from '../../../Models/Admin/Materia/materia-item';
import { PensumItem } from '../../../Models/Admin/Pensum/pensum-item';
import { PensumMateriaItem } from '../../../Models/Admin/PensumMateria/pensum-materia-item';
import { MateriaService } from '../../Services/Admin/Materia/materia-service';
import { PensumMateriaService } from '../../Services/Admin/PensumMateria/pensum-materia-service';
import { PensumService } from '../../Services/Admin/Pensum/pensum-service';

import { PensumMateria } from './pensum-materia';

describe('PensumMateria', () => {
  let component: PensumMateria;
  let fixture: ComponentFixture<PensumMateria>;
  let relacionGuardada: PensumMateriaItem | undefined;
  const materias: MateriaItem[] = [
    { idMateria: 3, nombre: 'Armonía', codigo: 'MUS101' },
  ];
  const pensums: PensumItem[] = [
    { idPensum: 7, nombre: 'Pensum clásico', idDepartamento: 1, activo: true },
  ];

  beforeEach(async () => {
    relacionGuardada = undefined;

    await TestBed.configureTestingModule({
      imports: [PensumMateria],
      providers: [
        {
          provide: MateriaService,
          useValue: { obtenerMaterias: () => of(materias) },
        },
        {
          provide: PensumService,
          useValue: { obtenerPensums: () => of(pensums) },
        },
        {
          provide: PensumMateriaService,
          useValue: {
            agregarMateria: (relacion: PensumMateriaItem) => {
              relacionGuardada = relacion;
              return of({});
            },
          },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensumMateria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('carga materias y pensums para los selectores', () => {
    expect(component.materias).toEqual(materias);
    expect(component.pensums).toEqual(pensums);
  });

  it('guarda la relación y limpia la selección al finalizar', () => {
    component.materiaSeleccionada = 3;
    component.pensumSeleccionado = 7;

    component.guardarRelacion();

    expect(relacionGuardada).toEqual({ idMateria: 3, idPensum: 7 });
    expect(component.mensajeExito).toBe('La materia se vinculó al pensum correctamente.');
    expect(component.materiaSeleccionada).toBeNull();
    expect(component.pensumSeleccionado).toBeNull();
  });
});
