import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarEstudiantes } from './editar-estudiantes';

describe('EditarEstudiantes', () => {
  let component: EditarEstudiantes;
  let fixture: ComponentFixture<EditarEstudiantes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarEstudiantes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarEstudiantes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
