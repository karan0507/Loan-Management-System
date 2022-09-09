import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VaultTransferComponent } from './vault-transfer.component';

describe('VaultTransferComponent', () => {
  let component: VaultTransferComponent;
  let fixture: ComponentFixture<VaultTransferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VaultTransferComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VaultTransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
