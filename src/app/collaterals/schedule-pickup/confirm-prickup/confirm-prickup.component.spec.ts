import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmPrickupComponent } from './confirm-prickup.component';

describe('ConfirmPrickupComponent', () => {
  let component: ConfirmPrickupComponent;
  let fixture: ComponentFixture<ConfirmPrickupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfirmPrickupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfirmPrickupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
