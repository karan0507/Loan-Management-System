import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BarcodesRoutingModule } from './barcodes-routing.module';
import { BarcodesComponent } from './barcodes/barcodes.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { SharedModule } from '../shared/shared.module';
import { AgmCoreModule } from '@agm/core';


@NgModule({
  declarations: [BarcodesComponent],
  imports: [
    CommonModule,
    BarcodesRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DemoNgZorroAntdModule,
    SharedModule,
    AgmCoreModule
  ]
})
export class BarcodesModule { }
