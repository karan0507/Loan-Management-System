import { NgxPermissionsModule } from 'ngx-permissions';
import { ThemeConstantService } from './../shared/services/theme-constant.service';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomersRoutingModule } from './customers-routing.module';
import { CustomersComponent } from './customers/customers.component';
import {DemoNgZorroAntdModule} from './../ng-zorro-antd.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonActionsComponent } from './common-actions/common-actions.component';
import { AddEditCustomerComponent } from './add-edit-customer/add-edit-customer.component';
import { ViewCustomerComponent } from './view-customer/view-customer.component';
import { NgChartjsModule } from 'ng-chartjs';
import { SharedModule } from '../shared/shared.module';
import { NgxJsonViewerModule } from 'ngx-json-viewer';
// import {PrettyJsonModule} from 'angular2-prettyjson';
@NgModule({
  declarations: [CustomersComponent, CommonActionsComponent, AddEditCustomerComponent, ViewCustomerComponent],
  imports: [
    CommonModule,
    CustomersRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    DemoNgZorroAntdModule,
    NgChartjsModule,
    SharedModule,
    NgxPermissionsModule,
    NgxJsonViewerModule,
    // PrettyJsonModule
  ],
  providers: [
    ThemeConstantService,
],
})
export class CustomersModule { }
