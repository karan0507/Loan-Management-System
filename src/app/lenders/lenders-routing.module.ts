import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddLenderComponent } from './lenders/add-lender/add-lender.component';
import { LendersComponent } from './lenders/lenders.component';
import { ViewLendersComponent } from './view-lenders/view-lenders.component';

const routes: Routes = [
  {
    path: '',
    component: LendersComponent,
    data: {
      title: 'Lenders List',
      parent: 'Lenders',
      custom_url: 'lenders',
      globalCommonData:{
        hideBranchFilter : false,
        hidGlobalButton : false,
        btn_name: '+ Add Lenders',
        btn_url:'/lenders/add-lender'
        },
    }
  },


  {
    path: '',
    data: {
      title: 'Lenders List',
      parent: 'Lenders',
      custom_url: 'lenders'
    },
    children: [
      { 
        path: 'add-lender',
        component: AddLenderComponent,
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
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LendersRoutingModule { }
