import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditDistributorComponent } from './add-edit-distributor.component';

describe('AddEditDistributorComponent', () => {
  let component: AddEditDistributorComponent;
  let fixture: ComponentFixture<AddEditDistributorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditDistributorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditDistributorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
