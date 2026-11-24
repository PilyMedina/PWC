import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ConsultaAuditoria } from '../../../Models/Admin/Accion/consulta-auditoria';
import { RespuestaAuditoria } from '../../../Models/Admin/Accion/respuesta-auditoria';
import { AccionAuditoriaService } from '../../Services/Admin/Accion/accion-auditoria-service';

import { Accion } from './accion';

describe('Accion', () => {
  let component: Accion;
  let fixture: ComponentFixture<Accion>;
  let consultas: ConsultaAuditoria[];

  beforeEach(async () => {
    consultas = [];
    const respuesta: RespuestaAuditoria = {
      pagina: 1,
      tamanoPagina: 10,
      total: 0,
      registros: [],
    };

    await TestBed.configureTestingModule({
      imports: [Accion],
      providers: [
        {
          provide: AccionAuditoriaService,
          useValue: {
            consultar: (filtros: ConsultaAuditoria) => {
              consultas.push({ ...filtros });
              return of(respuesta);
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Accion);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('resets to the first page and sends the current filters when searching', () => {
    component.filtros.accion = 'Actualizar';
    component.filtros.idUsuario = 12;
    component.filtros.pagina = 3;

    component.buscar();

    const ultimaConsulta = consultas[consultas.length - 1];
    expect(ultimaConsulta.pagina).toBe(1);
    expect(ultimaConsulta.accion).toBe('Actualizar');
    expect(ultimaConsulta.idUsuario).toBe(12);
  });
});
