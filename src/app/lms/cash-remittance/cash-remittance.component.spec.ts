import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CashRemittanceComponent } from './cash-remittance.component';

describe('CashRemittanceComponent', () => {
  let component: CashRemittanceComponent;
  let fixture: ComponentFixture<CashRemittanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CashRemittanceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CashRemittanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
