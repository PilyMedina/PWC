import { TestBed } from '@angular/core/testing';

import { PeriodoAcademicoService } from './periodo-academico-service';

describe('PeriodoAcademicoService', () => {
  let service: PeriodoAcademicoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PeriodoAcademicoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
