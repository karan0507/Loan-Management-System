import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DistributorsRoutingModule } from './distributors-routing.module';
import { DistributorsComponent } from './distributors/distributors.component';
import { AuthorizeUserComponent } from './authorize-user/authorize-user.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';


@NgModule({
  declarations: [DistributorsComponent, AuthorizeUserComponent],
  imports: [
    CommonModule,
    DistributorsRoutingModule,
    DemoNgZorroAntdModule
  ]
})
export class DistributorsModule { }
