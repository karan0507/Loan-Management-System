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
      parent: 'Masters'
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
      parent: 'Masters'
    },
    children: [
      {
        path: 'employee',
        data: {
          title: 'Employees',
          parent: 'Masters',
          custom_url: 'masters/employee'
        },
        children:[
          {
            path: 'add-employee',
            component: AddEmployeComponent,
            data: {
              title: 'Add Employee',
              parent: 'Masters',
              custom_url: 'add-employee'
            }
          },
          {
            path: 'edit-employee',
            component: AddEmployeComponent,
            data: {
              title: 'Edit Employee',
              parent: 'Masters',
              custom_url: 'edit-employee'
            }
          },
        ]
      },
      {
        path: 'branches',
        data: {
          title: 'Branches',
          parent: 'Masters',
          custom_url: 'masters/branches'
        },
        children:[
          {
            path: 'add-branch',
            component: AddBranchComponent,
            data: {
              title: 'Add Branch',
              parent: 'Masters',
              custom_url: 'add-branch'
            }
          },
          {
            path: 'edit-branch/:id',
            component: AddBranchComponent,
            data: {
              title: 'Edit Branch',
              parent: 'Masters',
              custom_url: 'edit-branch'
            }
          },
        ]
      },
      {
        path: 'vaults',
        data: {
          title: 'Vaults',
          parent: 'Masters',
          custom_url: 'masters/vaults'
        },
        children:[
          {
            path: 'add-vault',
            component: AddVaultComponent,
            data: {
              title: 'Add Vault',
              parent: 'Masters',
              custom_url: 'add-vault'
            }
          },
          {
            path: 'edit-vault',
            component: AddVaultComponent,
            data: {
              title: 'Edit Vault',
              parent: 'Masters',
              custom_url: 'edit-vault'
            }
          },
          {
            path: 'view-collaterals',
            component: ViewCollateralsComponent,
            data: {
              title: 'View Collaterals',
              parent: 'Masters',
              custom_url: 'view-collaterals'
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
