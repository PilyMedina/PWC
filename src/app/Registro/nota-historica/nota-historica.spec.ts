import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotaHistorica } from './nota-historica';

describe('NotaHistorica', () => {
  let component: NotaHistorica;
  let fixture: ComponentFixture<NotaHistorica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotaHistorica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotaHistorica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
