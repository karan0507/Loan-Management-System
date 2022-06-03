import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCollateralsComponent } from './view-collaterals.component';

describe('ViewCollateralsComponent', () => {
  let component: ViewCollateralsComponent;
  let fixture: ComponentFixture<ViewCollateralsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewCollateralsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewCollateralsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
