import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddEditCustomerComponent } from './add-edit-customer/add-edit-customer.component';
import { CustomersComponent } from './customers/customers.component';

const routes: Routes = [
  {
    path: '',
    component: CustomersComponent,
    data: {
      title: 'Customer',
    }
  },
  {
    path: '',
    data: {
      title: 'Customer',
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
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomersRoutingModule { }
