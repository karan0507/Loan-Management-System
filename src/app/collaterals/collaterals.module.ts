import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CollateralsRoutingModule } from './collaterals-routing.module';
import { CollateralsComponent } from './collaterals/collaterals.component';


@NgModule({
  declarations: [CollateralsComponent],
  imports: [
    CommonModule,
    CollateralsRoutingModule
  ]
})
export class CollateralsModule { }
