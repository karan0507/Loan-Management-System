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
    }
  },
  {
    path: '',
    data: {
      parent: 'Customer',
    },
    children: [
      {
        path: 'add-customer',
        component:AddEditCustomerComponent,
        data: {
          title:'Add Customer',
          parent:'Customer',
          custom_url: ''
        }
      },
      {
        path: 'edit-customer',
        component:AddEditCustomerComponent,
        data: {
          title:'Edit Customer',
          parent:'Customer',
          custom_url: ''
        }
      },
      {
        path: 'view-customer',
        component:ViewCustomerComponent,
        data: {
          title:'View Customer',
          parent:'Customer',
          custom_url: ''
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
