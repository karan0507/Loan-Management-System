import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayoutSchemeComponent } from './payout-scheme.component';

describe('PayoutSchemeComponent', () => {
  let component: PayoutSchemeComponent;
  let fixture: ComponentFixture<PayoutSchemeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PayoutSchemeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PayoutSchemeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
