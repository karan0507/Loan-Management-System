import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollateralsTableComponent } from './collaterals-table.component';

describe('CollateralsTableComponent', () => {
  let component: CollateralsTableComponent;
  let fixture: ComponentFixture<CollateralsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CollateralsTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CollateralsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
