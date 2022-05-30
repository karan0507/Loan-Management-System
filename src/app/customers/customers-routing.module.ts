import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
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
        data: {
          title:'Add Customer',
          parent:'Customer',
          custom_url: ''
        }
      },
      {
        path: 'edit-customer',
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
