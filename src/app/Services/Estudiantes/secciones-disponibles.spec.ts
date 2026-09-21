import { TestBed } from '@angular/core/testing';

import { SeccionesDisponibles } from './secciones-disponibles';

describe('SeccionesDisponibles', () => {
  let service: SeccionesDisponibles;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeccionesDisponibles);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
