import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { Calificaciones } from './calificaciones';

describe('Calificaciones', () => {
  let component: Calificaciones;
  let fixture: ComponentFixture<Calificaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Calificaciones],
      providers: [provideHttpClient()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Calificaciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
