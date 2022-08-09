import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditSchemeComponent } from './add-edit-scheme.component';

describe('AddEditSchemeComponent', () => {
  let component: AddEditSchemeComponent;
  let fixture: ComponentFixture<AddEditSchemeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditSchemeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditSchemeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
