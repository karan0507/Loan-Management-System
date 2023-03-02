import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanActionsComponent } from './loan-actions.component';

describe('LoanActionsComponent', () => {
  let component: LoanActionsComponent;
  let fixture: ComponentFixture<LoanActionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoanActionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoanActionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
