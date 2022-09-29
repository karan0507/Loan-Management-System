import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmountReceivedComponent } from './amount-received.component';

describe('AmountReceivedComponent', () => {
  let component: AmountReceivedComponent;
  let fixture: ComponentFixture<AmountReceivedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmountReceivedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AmountReceivedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
