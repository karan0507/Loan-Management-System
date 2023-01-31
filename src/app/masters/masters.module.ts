import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MastersRoutingModule } from './masters-routing.module';
import { EmployeesComponent } from './employees/employees.component';
import { DeliveryPersonComponent } from './delivery-person/delivery-person.component';
import { BranchesComponent } from './branches/branches.component';
import { VaultsComponent } from './vaults/vaults.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { AddEmployeComponent } from './employees/add-employe/add-employe.component';
import { PasswordComponent } from './employees/password/password.component';
import { AddBranchComponent } from './branches/add-branch/add-branch.component';
import { AddVaultComponent } from './vaults/add-vault/add-vault.component';
import { SchemeListComponent } from './scheme/scheme-list/scheme-list.component';
import { AddEditSchemeComponent } from './scheme/add-edit-scheme/add-edit-scheme.component';
import { ViewEmployeeComponent } from './employees/view-employee/view-employee.component';
import { ViewBranchComponent } from './branches/view-branch/view-branch.component';
import { ViewVaultComponent } from './vaults/view-vault/view-vault.component';
import { ViewSchemeComponent } from './scheme/view-scheme/view-scheme.component';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { SharedModule } from '../shared/shared.module';
import { SchemeDetailsComponent } from './scheme/add-edit-scheme/scheme-details/scheme-details.component';
import { NgxPermissionsModule } from 'ngx-permissions';
import { PayoutSchemeComponent } from './payout-scheme/payout-scheme.component';


@NgModule({
  declarations: [EmployeesComponent, DeliveryPersonComponent, BranchesComponent, VaultsComponent, AddEmployeComponent, PasswordComponent, AddBranchComponent, AddVaultComponent, SchemeListComponent, AddEditSchemeComponent, ViewEmployeeComponent, ViewBranchComponent, ViewVaultComponent, ViewSchemeComponent, SchemeDetailsComponent, PayoutSchemeComponent],
  imports: [
    CommonModule,
    MastersRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DemoNgZorroAntdModule,
    SharedModule,
    NgxPermissionsModule
  ] 
})
export class MastersModule { }
