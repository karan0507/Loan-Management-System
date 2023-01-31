import { PayoutSchemeComponent } from './payout-scheme/payout-scheme.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { DirtycheckGuard } from '../shared/services/dirtycheck.guard';
import { AddBranchComponent } from './branches/add-branch/add-branch.component';
import { BranchesComponent } from './branches/branches.component';
import { ViewBranchComponent } from './branches/view-branch/view-branch.component';
import { DeliveryPersonComponent } from './delivery-person/delivery-person.component';
import { AddEmployeComponent } from './employees/add-employe/add-employe.component';
import { EmployeesComponent } from './employees/employees.component';
import { ViewEmployeeComponent } from './employees/view-employee/view-employee.component';
import { AddEditSchemeComponent } from './scheme/add-edit-scheme/add-edit-scheme.component';
import { SchemeListComponent } from './scheme/scheme-list/scheme-list.component';
import { ViewSchemeComponent } from './scheme/view-scheme/view-scheme.component';
import { AddVaultComponent } from './vaults/add-vault/add-vault.component';
import { VaultsComponent } from './vaults/vaults.component';
import { ViewVaultComponent } from './vaults/view-vault/view-vault.component';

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
          parent: 'Masters',
          canActivate: [NgxPermissionsGuard],
          globalCommonData: {
            hideBranchFilter: false,
            hidGlobalButton: false,
            btn_name: '+ Add Employee',
            btn_url: '/masters/employee/add-employee',
            slug_name:'add_employee',
            permissions: {
              only: 'view_employee',
              redirectTo: 'authentication/error-1'
          }
          },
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
          parent: 'Masters',
          canActivate: [NgxPermissionsGuard],
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: false,
            btn_name: '+ Add Branch',
            btn_url: '/masters/branches/add-branch',
            slug_name:'add_branches',
            permissions: {
              only: 'view_branches',
              redirectTo: 'authentication/error-1'
          }
          },
        }
      },
      {
        path: 'vaults',
        component: VaultsComponent,
        data: {
          title: 'Vaults',
          parent: 'Masters',
          canActivate: [NgxPermissionsGuard],
          globalCommonData: {
            hideBranchFilter: false,
            hidGlobalButton: false,
            btn_name: '+ Add Vault',
            btn_url: '/masters/vaults/add-vault',
            slug_name:'add_vaults',
            permissions: {
              only: 'view_vaults',
              redirectTo: 'authentication/error-1'
          }
          },
        }
      },
      {
        path: 'scheme',
        component: SchemeListComponent,
        data: {
          title: 'Schemes',
          parent: 'Masters',
          canActivate: [NgxPermissionsGuard],
          globalCommonData: {
            hideBranchFilter: false,
            hidGlobalButton: true,
            btn_name: '+ Add Schemes',
            btn_url: '/masters/scheme/add-scheme',
            slug_name:'edit_scheme',
            permissions: {
              only: 'view_scheme',
              redirectTo: 'authentication/error-1'
          }
          },
        }
      },
      {
        path: 'payouts',
        component: PayoutSchemeComponent,
        data: {
          title: 'Payout Schemes',
          parent: 'Masters',
          canActivate: [NgxPermissionsGuard],
          globalCommonData: {
            hideBranchFilter: false,
            hidGlobalButton: true,
            permissions: {
              only: 'view_scheme',
              redirectTo: 'authentication/error-1'
          }
          },
        }
      },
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
        children: [
          {
            path: 'add-employee',
            component: AddEmployeComponent,canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Add Employee',
              parent: 'Masters',
              custom_url: 'add-employee',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'edit-employee',
            component: AddEmployeComponent,canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Edit Employee',
              parent: 'Masters',
              custom_url: 'edit-employee',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'view-employee',
            component: ViewEmployeeComponent,
            data: {
              title: 'View Employee',
              parent: 'Masters',
              custom_url: 'view-employee',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
                showStatus:true,
                btn_name: 'Edit Employee',
                btn_url:'/masters/employee/edit-employee'
              },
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
        children: [
          {
            path: 'add-branch',
            component: AddBranchComponent,canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Add Branch',
              parent: 'Masters',
              custom_url: 'add-branch',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'edit-branch',
            component: AddBranchComponent,canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Edit Branch',
              parent: 'Masters',
              custom_url: 'edit-branch',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'view-branch',
            component: ViewBranchComponent,
            data: {
              title: 'View Branch',
              parent: 'Masters',
              custom_url: 'view-branch',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,

              },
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
        children: [
          {
            path: 'add-vault',
            component: AddVaultComponent,canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Add Vault',
              parent: 'Masters',
              custom_url: 'add-vault',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'edit-vault',
            component: AddVaultComponent,canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Edit Vault',
              parent: 'Masters',
              custom_url: 'edit-vault',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'view-vaults',
            component: ViewVaultComponent,
            data: {
              title: 'View Vaults',
              parent: 'Masters',
              custom_url: 'view-vaults',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
        ]
      },

      {
        path: 'scheme',
        data: {
          title: 'Schemes',
          parent: 'Masters',
          custom_url: 'masters/scheme'
        },
        children: [
          {
            path: 'add-scheme',
            component: AddEditSchemeComponent,canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Add Scheme',
              parent: 'Masters',
              custom_url: 'add-scheme',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'edit-scheme',
            component: AddEditSchemeComponent,canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Edit Scheme',
              parent: 'Masters',
              custom_url: 'edit-scheme',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'view-scheme',
            component: ViewSchemeComponent,
            data: {
              title: 'View Scheme',
              parent: 'Masters',
              custom_url: 'view-scheme',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,

              },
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
