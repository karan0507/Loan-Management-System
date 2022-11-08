import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollatralsImagesInvoiceComponent } from './collatrals-images-invoice.component';

describe('CollatralsImagesInvoiceComponent', () => {
  let component: CollatralsImagesInvoiceComponent;
  let fixture: ComponentFixture<CollatralsImagesInvoiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CollatralsImagesInvoiceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CollatralsImagesInvoiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
