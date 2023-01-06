import { NgxPermissionsGuard } from 'ngx-permissions';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DirtycheckGuard } from '../shared/services/dirtycheck.guard';
import { AddEditAuthUserComponent } from './add-edit-auth-user/add-edit-auth-user.component';
import { AddEditDistributorComponent } from './add-edit-distributor/add-edit-distributor.component';
import { DistributorsComponent } from './distributors/distributors.component';
import { ViewDistributorComponent } from './view-distributor/view-distributor.component';

const routes: Routes = [
  {
    path: '',
    component: DistributorsComponent,
    data: {
      parent: 'Jeweller Partner',
      title: 'Jeweller Partner List',
      custom_url: 'distributors',
      canActivate: [NgxPermissionsGuard],
      globalCommonData: {
        hideBranchFilter: false,
        hidGlobalButton: false,
        btn_name: '+ Add Jeweller Partner',
        btn_url: 'distributors/add-distributor',
        slug_name: 'add_distributor',
      },
      permissions: {
        only: 'view_distributor',
        redirectTo: 'authentication/error-1'
      }
    }
  },
  {
    path: '',
    data: {
      parent: 'Jeweller Partner',
      title: 'Jeweller Partner List',
      custom_url: 'distributors'
    },
    children: [
      {
        path: 'add-distributor',
        component: AddEditDistributorComponent, canDeactivate: [DirtycheckGuard],
        data: {
          title: 'Add Jeweller Partner',
          parent: 'Jeweller Partner',
          custom_url: 'add-distributor',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
          },

        }
      },
      {
        path: 'edit-distributor',
        component: AddEditDistributorComponent, canDeactivate: [DirtycheckGuard],
        data: {
          title: 'Edit Jeweller Partner',
          parent: 'Jeweller Partner',
          custom_url: 'edit-distributor',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
          },
        }
      },
      {
        path: 'view-distributor',
        component: ViewDistributorComponent,
        data: {
          title: 'View Jeweller Partner',
          parent: 'Jeweller Partner',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
          },
        },
      },

    ]
  },


  {
    path: '',
    data: {
      parent: 'Jeweller Partner',
      title: 'Jeweller Partner List',
      custom_url: 'distributors'
    },
    children: [
      {
        path: 'view-distributor',
        data: {
          title: 'View Jeweller Partner',
          parent: 'Jeweller Partner',
          custom_url: 'distributors/view-distributor/:id',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
          },
        },
        children: [
          {
            path: ':id/add-auth-user',
            component: AddEditAuthUserComponent,
            data: {
              title: 'Add Autherized User',
              parent: 'Jeweller Partner',
              headerDisplay: "none",
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: ':id/edit-auth-user',
            component: AddEditAuthUserComponent,
            data: {
              title: 'Edit Autherized User',
              parent: 'Jeweller Partner',
              headerDisplay: "none",
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          }
        ]
      },

    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DistributorsRoutingModule { }
