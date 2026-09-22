import { TestBed } from '@angular/core/testing';

import { SeleccionMaterias } from './seleccion-materias';

describe('SeleccionMaterias', () => {
  let service: SeleccionMaterias;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeleccionMaterias);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
