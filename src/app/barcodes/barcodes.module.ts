import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BarcodesRoutingModule } from './barcodes-routing.module';
import { BarcodesComponent } from './barcodes/barcodes.component';


@NgModule({
  declarations: [BarcodesComponent],
  imports: [
    CommonModule,
    BarcodesRoutingModule
  ]
})
export class BarcodesModule { }
