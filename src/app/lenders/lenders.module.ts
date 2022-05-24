import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LendersRoutingModule } from './lenders-routing.module';
import { LendersComponent } from './lenders/lenders.component';


@NgModule({
  declarations: [LendersComponent],
  imports: [
    CommonModule,
    LendersRoutingModule
  ]
})
export class LendersModule { }
