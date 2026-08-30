import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbordEstudiantes } from './dashbord-estudiantes';

describe('DashbordEstudiantes', () => {
  let component: DashbordEstudiantes;
  let fixture: ComponentFixture<DashbordEstudiantes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbordEstudiantes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashbordEstudiantes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should expose exactly three student section tabs', () => {
    expect(component.tabs.length).toBe(3);
    expect(component.tabs.map(tab => tab.label)).toEqual([
      'Buscar estudiante',
      'Agregar estudiante',
      'Editar estudiante'
    ]);
  });
});
