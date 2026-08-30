import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodosEstudiantes } from './todos-estudiantes';

describe('TodosEstudiantes', () => {
  let component: TodosEstudiantes;
  let fixture: ComponentFixture<TodosEstudiantes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodosEstudiantes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodosEstudiantes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
