import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DistributorsRoutingModule } from './distributors-routing.module';
import { DistributorsComponent } from './distributors/distributors.component';
import { AuthorizeUserComponent } from './authorize-user/authorize-user.component';


@NgModule({
  declarations: [DistributorsComponent, AuthorizeUserComponent],
  imports: [
    CommonModule,
    DistributorsRoutingModule
  ]
})
export class DistributorsModule { }
