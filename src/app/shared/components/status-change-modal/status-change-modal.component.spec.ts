import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusChangeModalComponent } from './status-change-modal.component';

describe('StatusChangeModalComponent', () => {
  let component: StatusChangeModalComponent;
  let fixture: ComponentFixture<StatusChangeModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StatusChangeModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StatusChangeModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
