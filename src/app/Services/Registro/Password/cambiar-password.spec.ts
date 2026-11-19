import { TestBed } from '@angular/core/testing';

import { CambiarPassword } from './cambiar-password';

describe('CambiarPassword', () => {
  let service: CambiarPassword;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CambiarPassword);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
