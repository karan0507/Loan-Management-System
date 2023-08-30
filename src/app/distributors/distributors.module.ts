import { NgxPermissionsModule } from 'ngx-permissions';
import { AgmCoreModule } from '@agm/core';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DistributorsRoutingModule } from './distributors-routing.module';
import { DistributorsComponent } from './distributors/distributors.component';
import { AuthorizeUserComponent } from './authorize-user/authorize-user.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { AddEditDistributorComponent } from './add-edit-distributor/add-edit-distributor.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddEditAuthUserComponent } from './add-edit-auth-user/add-edit-auth-user.component';
import { ViewDistributorComponent } from './view-distributor/view-distributor.component';
import { NgChartjsModule } from 'ng-chartjs';
import { CommonActionsComponent } from './common-actions/common-actions.component';
import { SharedModule } from '../shared/shared.module';
import { NgxJsonViewerModule } from 'ngx-json-viewer';


@NgModule({
  declarations: [DistributorsComponent, AuthorizeUserComponent, AddEditDistributorComponent, AddEditAuthUserComponent, ViewDistributorComponent, CommonActionsComponent],
  imports: [
    CommonModule,
    DistributorsRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    DemoNgZorroAntdModule,
    NgChartjsModule,
    SharedModule,
    AgmCoreModule,
    NgxPermissionsModule,
    NgxJsonViewerModule
    // googlemapmo
  ]
})
export class DistributorsModule { }
