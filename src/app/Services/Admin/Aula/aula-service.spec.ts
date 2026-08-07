import { TestBed } from '@angular/core/testing';

import { AulaService } from '../../Admin/Aula/aula-service';

describe('AulaService', () => {
  let service: AulaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AulaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
