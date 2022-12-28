import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { DirtycheckGuard } from '../shared/services/dirtycheck.guard';
import { AddLenderComponent } from './lenders/add-lender/add-lender.component';
import { LendersComponent } from './lenders/lenders.component';
import { ParentLenderComponent } from './parent-lender/parent-lender.component';
import { ViewLendersComponent } from './view-lenders/view-lenders.component';

const routes: Routes = [
  {
    path: '',
    data: {
      parent: 'Lenders'
    },
    children: [
      {
        path: 'child-lenders',
        component: LendersComponent, 
        data: {
          title: 'Lender',
          parent: 'Lenders',
          custom_url: 'lenders/child-lenders',
          canActivate: [NgxPermissionsGuard],
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: false,
            btn_name: '+ Add Lenders',
            btn_url: '/lenders/child-lenders/add-lender',
            slug_name:'add_lender',
            permissions: {
              only: 'view_child_lender',
              redirectTo: 'authentication/error-1'
          }
          },
        }
      },
      {
        path: 'parent-lenders',
        component: ParentLenderComponent,
        data: {
          title: 'Parent Lenders',
          parent: 'Lenders',
          custom_url: 'lenders/parent-lenders',
          canActivate: [NgxPermissionsGuard],
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: false,
            btn_name: '+ Add Lenders',
            btn_url: '/lenders/parent-lenders/add-lender',
            slug_name:'add_lender',
            permissions: {
              only: 'view_parent_lender',
              redirectTo: 'authentication/error-1'
          }
          },
        }
      }
    ]
  },


  {
    path: '',
    data: {
      parent: 'Lenders',
    },
    children: [
      {
        path: 'child-lenders',
        data: {
          title: 'Lender',
          parent: 'Lenders',
          custom_url: '/lenders/child-lenders'
        },
        children: [
          { 
            path: 'add-lender',
            component: AddLenderComponent, canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Add Lender',
              parent: 'Lenders',
              custom_url: 'add-lender',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'edit-lender',
            component: AddLenderComponent,
            data: {
              title: 'Edit Lender',
              parent: 'Lenders',
              custom_url: 'edit-lender',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'view-lender',
            component: ViewLendersComponent,
            data: {
              title: 'View Lender',
              parent: 'Lenders',
              custom_url: 'view-lender',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          }
        ]
      },
      {
        path: 'parent-lenders',
        data: {
          title: 'Parent Lenders',
          parent: 'Lenders',
          custom_url: '/lenders/parent-lenders'
        },
        children: [
          {
            path: 'edit-lender',
            component: AddLenderComponent, canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Edit Lender',
              parent: 'Lenders',
              custom_url: 'edit-lender',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          { 
            path: 'add-lender',
            component: AddLenderComponent, canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Add Lender',
              parent: 'Lenders',
              custom_url: 'add-lender',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'view-lender',
            component: ViewLendersComponent,
            data: {
              title: 'View Lender',
              parent: 'Lenders',
              custom_url: 'view-lender',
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
export class LendersRoutingModule { }
