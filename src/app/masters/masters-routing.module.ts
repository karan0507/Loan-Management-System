import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddBranchComponent } from './branches/add-branch/add-branch.component';
import { BranchesComponent } from './branches/branches.component';
import { DeliveryPersonComponent } from './delivery-person/delivery-person.component';
import { AddEmployeComponent } from './employees/add-employe/add-employe.component';
import { EmployeesComponent } from './employees/employees.component';
import { AddVaultComponent } from './vaults/add-vault/add-vault.component';
import { VaultsComponent } from './vaults/vaults.component';
import { ViewCollateralsComponent } from './vaults/view-collaterals/view-collaterals.component';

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
  },

  
  {
    path: '',
    data: {
      title: 'Masters'
    },
    children: [
      {
        path: 'employee',
        data: {
          title: 'Employees',
          parent: 'Masters'
        },
        children:[
          {
            path: 'add-employee',
            component: AddEmployeComponent,
            data: {
              title: 'Add Employee',
              parent: 'Employees'
            }
          },
          {
            path: 'edit-employee',
            component: AddEmployeComponent,
            data: {
              title: 'Edit Employee',
              parent: 'Employees'
            }
          },
        ]
      },
      {
        path: 'branches',
        data: {
          title: 'Branches',
          parent: 'Masters'
        },
        children:[
          {
            path: 'add-branch',
            component: AddBranchComponent,
            data: {
              title: 'Add Branch',
              parent: 'Branches'
            }
          },
          {
            path: 'edit-branch',
            component: AddBranchComponent,
            data: {
              title: 'Edit Branch',
              parent: 'Branches'
            }
          },
        ]
      },
      {
        path: 'vaults',
        data: {
          title: 'Vaults',
          parent: 'Masters'
        },
        children:[
          {
            path: 'add-vault',
            component: AddVaultComponent,
            data: {
              title: 'Add Vault',
              parent: 'Vaults'
            }
          },
          {
            path: 'edit-vault',
            component: AddVaultComponent,
            data: {
              title: 'Edit Vault',
              parent: 'Vaults'
            }
          },
          {
            path: 'view-collaterals',
            component: ViewCollateralsComponent,
            data: {
              title: 'View Collaterals',
              parent: 'Vaults'
            }
          },
        ]
      },
    ]
  }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MastersRoutingModule { }
