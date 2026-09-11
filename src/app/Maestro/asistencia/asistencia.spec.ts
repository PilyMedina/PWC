import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { Asistencia } from './asistencia';

describe('Asistencia', () => {
  let component: Asistencia;
  let fixture: ComponentFixture<Asistencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asistencia],
      providers: [provideHttpClient()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asistencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
