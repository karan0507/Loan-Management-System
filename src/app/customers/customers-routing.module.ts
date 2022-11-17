import { NgxPermissionsGuard } from 'ngx-permissions';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DirtycheckGuard } from '../shared/services/dirtycheck.guard';
import { AddEditCustomerComponent } from './add-edit-customer/add-edit-customer.component';
import { CustomersComponent } from './customers/customers.component';
import { ViewCustomerComponent } from './view-customer/view-customer.component';

const routes: Routes = [
  {
    path: '',
    component: CustomersComponent,
    canActivate: [NgxPermissionsGuard],
    data: {
      parent: 'Customer',
      title: 'Customers List',
      custom_url: 'customer',
      permissions: {
        only: 'view_customer',
        redirectTo: 'authentication/error-1'
    },
      globalCommonData:{
        hideBranchFilter : false,
        hidGlobalButton : false,
        btn_name: '+ Add Customer',
        btn_url:'/customer/add-customer',
        slug_name:'add_customer'
        },
    }
  },
  {
    path: '',
    data: {
      parent: 'Customer',
      title: 'Customers List',
      custom_url: 'customer'
    },
    children: [
      {
        path: 'add-customer',
        component:AddEditCustomerComponent, canDeactivate:[DirtycheckGuard],
        data: {
          title:'Add Customer',
          parent:'Customer',
          custom_url: 'add-customer',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
          },
        }
      },
      {
        path: 'edit-customer',
        component:AddEditCustomerComponent,canDeactivate:[DirtycheckGuard],
        data: {
          title:'Edit Customer',
          parent:'Customer',
          custom_url: 'edit-customer',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
          },
        }
      },
      {
        path: 'view-customer',
        component:ViewCustomerComponent,
        data: {
          title:'View Customer',
          parent:'Customer',
          custom_url: 'view-customer',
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
export class CustomersRoutingModule { }
