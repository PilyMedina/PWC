import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prerrequisito } from './prerrequisito';

describe('Prerrequisito', () => {
  let component: Prerrequisito;
  let fixture: ComponentFixture<Prerrequisito>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prerrequisito]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Prerrequisito);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
