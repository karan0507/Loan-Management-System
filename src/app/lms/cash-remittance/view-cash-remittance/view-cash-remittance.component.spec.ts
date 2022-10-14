import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCashRemittanceComponent } from './view-cash-remittance.component';

describe('ViewCashRemittanceComponent', () => {
  let component: ViewCashRemittanceComponent;
  let fixture: ComponentFixture<ViewCashRemittanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewCashRemittanceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewCashRemittanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
