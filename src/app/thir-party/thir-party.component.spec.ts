import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThirPartyComponent } from './thir-party.component';

describe('ThirPartyComponent', () => {
  let component: ThirPartyComponent;
  let fixture: ComponentFixture<ThirPartyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ThirPartyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ThirPartyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
