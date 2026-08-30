import { TestBed } from '@angular/core/testing';

import { CrearMaestroService } from './crear-maestro-service';

describe('CrearMaestroService', () => {
  let service: CrearMaestroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrearMaestroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
