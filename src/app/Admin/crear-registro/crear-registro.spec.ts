import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { RegistroService } from '../../Services/Admin/Registro/registro-service';

import { CrearRegistro } from './crear-registro';

describe('CrearRegistro', () => {
  let component: CrearRegistro;
  let fixture: ComponentFixture<CrearRegistro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearRegistro],
      providers: [
        {
          provide: RegistroService,
          useValue: {
            crearRegistro: () => of({ success: true, message: 'Registro creado' }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearRegistro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
