import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccessControlRoutingModule } from './access-control-routing.module';
import { PermissionComponent } from './permission/permission.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RoleManagementComponent } from './role-management/role-management.component';
import { ManagePermissionsComponent } from './permission/manage-permissions/manage-permissions.component';

@NgModule({
  declarations: [PermissionComponent, RoleManagementComponent, ManagePermissionsComponent],
  imports: [
    CommonModule,
    AccessControlRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DemoNgZorroAntdModule
  ]
})
export class AccessControlModule { }
