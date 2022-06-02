import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BranchesComponent } from './branches/branches.component';
import { DeliveryPersonComponent } from './delivery-person/delivery-person.component';
import { EmployeesComponent } from './employees/employees.component';
import { VaultsComponent } from './vaults/vaults.component';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Masters'
    },
    children: [
      {
        path: 'employee',
        component: EmployeesComponent,
        data: {
          title: 'Employees',
          parent: 'Masters'
        }
      },
      {
        path: 'delivery-person',
        component: DeliveryPersonComponent,
        data: {
          title: 'Delivery person',
          parent: 'Masters'
        }
      },
      {
        path: 'branches',
        component: BranchesComponent,
        data: {
          title: 'Branches',
          parent: 'Masters'
        }
      },
      {
        path: 'vaults',
        component: VaultsComponent,
        data: {
          title: 'Vaults',
          parent: 'Masters'
        }
      }
    ]
  }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MastersRoutingModule { }
