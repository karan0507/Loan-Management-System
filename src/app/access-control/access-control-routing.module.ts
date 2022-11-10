import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { PermissionComponent } from './permission/permission.component';

const routes: Routes = [
  {
    path: '',
    data: {
      parent: 'Access Control'
    },
    children: [
      {
        path: 'permissions',
        component: PermissionComponent,
        data: {
          title: 'Permission',
          parent: 'Access Control',
          custom_url: 'access-control/permissions',
          canActivate: [NgxPermissionsGuard],
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
            permissions: {
              only: 'view_access_control',
              redirectTo: 'authentication/error-1'
          }
          },
        },
        children: []
      }]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccessControlRoutingModule { }
