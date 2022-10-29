import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackegeTableComponent } from './packege-table.component';

describe('PackegeTableComponent', () => {
  let component: PackegeTableComponent;
  let fixture: ComponentFixture<PackegeTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackegeTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackegeTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
