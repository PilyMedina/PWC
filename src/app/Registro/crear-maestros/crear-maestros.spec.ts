import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearMaestros } from './crear-maestros';

describe('CrearMaestros', () => {
  let component: CrearMaestros;
  let fixture: ComponentFixture<CrearMaestros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearMaestros]
    }).compileComponents();

    fixture = TestBed.createComponent(CrearMaestros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should consider the form valid only when all fields are complete and valid', () => {
    component.maestro = {
      nombre: 'Ana',
      apellido: 'García',
      correo: 'ana@gmail.com',
      password: 'Clave#1234'
    };

    expect(component.formularioListo).toBeTrue();

    component.maestro.correo = 'ana@hotmail.com';
    expect(component.formularioListo).toBeFalse();

    component.maestro.correo = 'ana@gmail.com';
    component.maestro.password = 'abc123';
    expect(component.formularioListo).toBeFalse();
  });
});
