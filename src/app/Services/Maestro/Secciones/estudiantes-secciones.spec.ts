import { TestBed } from '@angular/core/testing';

import { EstudiantesSecciones } from './estudiantes-secciones';

describe('EstudiantesSEcciones', () => {
  let service: EstudiantesSecciones;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EstudiantesSecciones);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
