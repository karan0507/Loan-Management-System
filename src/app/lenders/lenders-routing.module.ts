import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddLenderComponent } from './lenders/add-lender/add-lender.component';
import { LendersComponent } from './lenders/lenders.component';

const routes: Routes = [
  {
    path: '',
    component: LendersComponent,
    data: {
      title: 'Lenders',
      parent: 'Lenders'
    }
  },


  {
    path: '',
    data: {
      title: 'Lenders'
    },
    children: [
      {
        path: 'add-lender',
        component: AddLenderComponent,
        data: {
          title: 'Add Lender',
          parent: 'Lenders'
        }
      },
      {
        path: 'edit-lender',
        component: AddLenderComponent,
        data: {
          title: 'Edit Lender',
          parent: 'Lenders'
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
