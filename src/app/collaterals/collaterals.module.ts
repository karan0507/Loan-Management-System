import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';

import { CollateralsRoutingModule } from './collaterals-routing.module';
import { CollateralsComponent } from './collaterals/collaterals.component';


@NgModule({
  declarations: [CollateralsComponent],
  imports: [
    CommonModule,
    CollateralsRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DemoNgZorroAntdModule
  ]
})
export class CollateralsModule { }
