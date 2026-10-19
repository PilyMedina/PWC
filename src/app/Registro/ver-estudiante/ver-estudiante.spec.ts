import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerEstudiante } from './ver-estudiante';

describe('VerEstudiante', () => {
  let component: VerEstudiante;
  let fixture: ComponentFixture<VerEstudiante>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerEstudiante]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerEstudiante);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
