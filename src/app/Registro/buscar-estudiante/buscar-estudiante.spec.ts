import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarEstudiante } from './buscar-estudiante';

describe('BuscarEstudiante', () => {
  let component: BuscarEstudiante;
  let fixture: ComponentFixture<BuscarEstudiante>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarEstudiante]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscarEstudiante);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
