import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    data: {
      parent: 'Access Control'
    },
    children: [
      {
        path: 'permissions',
        data: {
          title: 'Permission',
          parent: 'Access Control',
          custom_url: 'access-control/permissions',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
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
