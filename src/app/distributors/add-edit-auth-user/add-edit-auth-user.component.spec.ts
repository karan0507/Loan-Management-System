import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditAuthUserComponent } from './add-edit-auth-user.component';

describe('AddEditAuthUserComponent', () => {
  let component: AddEditAuthUserComponent;
  let fixture: ComponentFixture<AddEditAuthUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditAuthUserComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditAuthUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
