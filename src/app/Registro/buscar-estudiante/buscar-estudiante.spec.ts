import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BuscarEstudianteItem } from '../../../Models/Registro/Estudiante/buscar-estudiante-item';
import { EstudianteService } from '../../Services/Registro/Estudiante/estudiante-service';

import { BuscarEstudiante } from './buscar-estudiante';

describe('BuscarEstudiante', () => {
  let component: BuscarEstudiante;
  let fixture: ComponentFixture<BuscarEstudiante>;
  const estudiante: BuscarEstudianteItem = {
    idEstudiante: 1,
    matricula: 'A001',
    nombre: 'Ana',
    apellido: 'Pérez',
    sexo: 'F',
    fechaNacimiento: '',
    correo: 'ana@example.com',
    telefono: '',
    direccion: '',
    cedula: '001-0000000-1',
    departamento: '',
    idUsuario: null,
    estudiosAnteriores: '',
    lugarEstudiosAnteriores: '',
    nombrePadre: '',
    nombreMadre: '',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarEstudiante],
      providers: [
        {
          provide: EstudianteService,
          useValue: { obtenerTodosLosEstudiantes: () => of([estudiante]) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(BuscarEstudiante);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads all students and filters them locally by the applied search term', () => {
    component.filtro = '  ana  ';
    component.buscar();

    
  });
});
