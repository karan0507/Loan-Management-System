import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmDropComponent } from './confirm-drop.component';

describe('ConfirmDropComponent', () => {
  let component: ConfirmDropComponent;
  let fixture: ComponentFixture<ConfirmDropComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfirmDropComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfirmDropComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
