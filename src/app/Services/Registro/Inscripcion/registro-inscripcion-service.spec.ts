import { TestBed } from '@angular/core/testing';

import { RegistroInscripcionService } from './registro-inscripcion-service';

describe('RegistroInscripcionService', () => {
  let service: RegistroInscripcionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegistroInscripcionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
