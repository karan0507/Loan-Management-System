import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduleDropComponent } from './schedule-drop.component';

describe('ScheduleDropComponent', () => {
  let component: ScheduleDropComponent;
  let fixture: ComponentFixture<ScheduleDropComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScheduleDropComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScheduleDropComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
