import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LendersRoutingModule } from './lenders-routing.module';
import { LendersComponent } from './lenders/lenders.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { AddLenderComponent } from './lenders/add-lender/add-lender.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [LendersComponent, AddLenderComponent],
  imports: [
    CommonModule,
    LendersRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DemoNgZorroAntdModule
  ]
})
export class LendersModule { }
