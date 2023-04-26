import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { PermissionComponent } from './permission/permission.component';
import { AppVersionComponent } from './app-version/app-version.component';

const routes: Routes = [
  {
    path: '',
    data: {
      parent: 'KVIX'
    },
    children: [
      {
        path: 'permissions',
        component: PermissionComponent,
        data: {
          title: 'Access Control',
          parent: 'KVIX',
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
      },
      {
        path: 'app-version',
        component: AppVersionComponent,
        data: {
          title: 'App Versions',
          parent: 'KVIX',
          custom_url: 'access-control/app-version',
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
      },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccessControlRoutingModule { }
