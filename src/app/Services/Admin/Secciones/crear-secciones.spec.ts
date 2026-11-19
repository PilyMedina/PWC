import { TestBed } from '@angular/core/testing';

import { CrearSecciones } from './crear-secciones';

describe('CrearSecciones', () => {
  let service: CrearSecciones;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrearSecciones);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
