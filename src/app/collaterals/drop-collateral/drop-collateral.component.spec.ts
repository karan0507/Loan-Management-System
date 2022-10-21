import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DropCollateralComponent } from './drop-collateral.component';

describe('DropCollateralComponent', () => {
  let component: DropCollateralComponent;
  let fixture: ComponentFixture<DropCollateralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DropCollateralComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DropCollateralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
