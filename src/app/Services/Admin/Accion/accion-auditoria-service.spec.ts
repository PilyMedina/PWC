import { TestBed } from '@angular/core/testing';

import { AccionAuditoriaService } from './accion-auditoria-service';

describe('AccionAuditoriaService', () => {
  let service: AccionAuditoriaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccionAuditoriaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
