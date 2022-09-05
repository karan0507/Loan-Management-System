import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentLenderComponent } from './parent-lender.component';

describe('ParentLenderComponent', () => {
  let component: ParentLenderComponent;
  let fixture: ComponentFixture<ParentLenderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParentLenderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ParentLenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
