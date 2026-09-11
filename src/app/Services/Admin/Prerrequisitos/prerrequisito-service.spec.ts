import { TestBed } from '@angular/core/testing';

import { PrerrequisitoService } from './prerrequisito-service';

describe('PrerrequisitoService', () => {
  let service: PrerrequisitoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PrerrequisitoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
