import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddEditAuthUserComponent } from './add-edit-auth-user/add-edit-auth-user.component';
import { AddEditDistributorComponent } from './add-edit-distributor/add-edit-distributor.component';
import { DistributorsComponent } from './distributors/distributors.component';
import { ViewDistributorComponent } from './view-distributor/view-distributor.component';

const routes: Routes = [
  {
    path: '',
    component: DistributorsComponent,
    data: {
      title: 'Distributors',
      parent: 'Distributors'
    }
  },
  {
    path: '',
    data: {
      title: 'Distributors',
    },
    children:[
      {
        path: 'add-distributor',
        component: AddEditDistributorComponent,
        data: {
          title: 'Add Distributors',
          parent: 'Distributors'
        }
      },
      {
        path: 'edit-distributor',
        component: AddEditDistributorComponent,
        data: {
          title: 'Edit Distributors',
          parent: 'Distributors'
        }
      },
      {
        path: 'view-distributor',
        component: ViewDistributorComponent,
        data: {
          title: 'View Distributors',
          parent: 'Distributors'
        }
      },
      {
        path: 'add-auth-user',
        component: AddEditAuthUserComponent,
        data: {
          title: 'Add Autherized User',
          parent: 'Distributors'
        }
      },
      {
        path: 'edit-auth-user',
        component: AddEditAuthUserComponent,
        data: {
          title: 'Edit Distributors',
          parent: 'Distributors'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DistributorsRoutingModule { }
