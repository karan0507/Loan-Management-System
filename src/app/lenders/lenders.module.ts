import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LendersRoutingModule } from './lenders-routing.module';
import { LendersComponent } from './lenders/lenders.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { AddLenderComponent } from './lenders/add-lender/add-lender.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ViewLendersComponent } from './view-lenders/view-lenders.component';
import { ParentLenderComponent } from './parent-lender/parent-lender.component';
import { AmountReceivedComponent } from './lenders/amount-received/amount-received.component';
import { UpdateLineComponent } from './lenders/update-line/update-line.component';
import { UploadDocumentComponent } from './lenders/upload-document/upload-document.component';
import { SharedModule } from '../shared/shared.module';
import { AvoidNumbersDirective } from '../shared/directives/avoid-numbers.directive';
import { NgxPermissionsModule } from 'ngx-permissions';


@NgModule({
  declarations: [LendersComponent, AddLenderComponent, ViewLendersComponent, ParentLenderComponent, AmountReceivedComponent,UpdateLineComponent, UploadDocumentComponent],
  imports: [
    CommonModule,
    LendersRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DemoNgZorroAntdModule,
    SharedModule,
    NgxPermissionsModule
  ]
})
export class LendersModule { }
