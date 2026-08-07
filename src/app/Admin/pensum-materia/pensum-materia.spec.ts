import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PensumMateria } from './pensum-materia';

describe('PensumMateria', () => {
  let component: PensumMateria;
  let fixture: ComponentFixture<PensumMateria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PensumMateria]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PensumMateria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
