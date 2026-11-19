import { TestBed } from '@angular/core/testing';

import { NotaHistoricaService } from './nota-historica-service';

describe('NotaHistoricaService', () => {
  let service: NotaHistoricaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotaHistoricaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
