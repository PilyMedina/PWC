import { TestBed } from '@angular/core/testing';

import { SeccionOcupacionHubService } from './seccion-ocupacion-hub-service';

describe('SeccionOcupacionHubService', () => {
  let service: SeccionOcupacionHubService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeccionOcupacionHubService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
