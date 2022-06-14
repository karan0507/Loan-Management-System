import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddEditCustomerComponent } from './add-edit-customer/add-edit-customer.component';
import { CustomersComponent } from './customers/customers.component';
import { ViewCustomerComponent } from './view-customer/view-customer.component';

const routes: Routes = [
  {
    path: '',
    component: CustomersComponent,
    data: {
      parent: 'Customer',
      title: 'Customers List',
      custom_url: 'customer'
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
        component:AddEditCustomerComponent,
        data: {
          title:'Add Customer',
          parent:'Customer',
          custom_url: 'add-customer'
        }
      },
      {
        path: 'edit-customer',
        component:AddEditCustomerComponent,
        data: {
          title:'Edit Customer',
          parent:'Customer',
          custom_url: 'edit-customer'
        }
      },
      {
        path: 'view-customer',
        component:ViewCustomerComponent,
        data: {
          title:'View Customer',
          parent:'Customer',
          custom_url: 'view-customer'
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
