import { TestBed } from '@angular/core/testing';

import { BuscarEstudiante } from './buscar-estudiante';

describe('BuscarEstudiante', () => {
  let service: BuscarEstudiante;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuscarEstudiante);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
