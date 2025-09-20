import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaCestas } from './lista-cestas';

describe('ListaCestas', () => {
  let component: ListaCestas;
  let fixture: ComponentFixture<ListaCestas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaCestas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaCestas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
