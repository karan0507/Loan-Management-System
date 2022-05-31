import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDeliveryStatusComponent } from './view-delivery-status.component';

describe('ViewDeliveryStatusComponent', () => {
  let component: ViewDeliveryStatusComponent;
  let fixture: ComponentFixture<ViewDeliveryStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewDeliveryStatusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewDeliveryStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
