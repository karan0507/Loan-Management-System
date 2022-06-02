import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DistributorsRoutingModule } from './distributors-routing.module';
import { DistributorsComponent } from './distributors/distributors.component';
import { AuthorizeUserComponent } from './authorize-user/authorize-user.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { AddEditDistributorComponent } from './add-edit-distributor/add-edit-distributor.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [DistributorsComponent, AuthorizeUserComponent, AddEditDistributorComponent],
  imports: [
    CommonModule,
    DistributorsRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    DemoNgZorroAntdModule
  ]
})
export class DistributorsModule { }
