import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LmsCalculationComponent } from './lms-calculation.component';

describe('LmsCalculationComponent', () => {
  let component: LmsCalculationComponent;
  let fixture: ComponentFixture<LmsCalculationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LmsCalculationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LmsCalculationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
