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
import { ViewCollateralsComponent } from './vaults/view-collaterals/view-collaterals.component';


@NgModule({
  declarations: [EmployeesComponent, DeliveryPersonComponent, BranchesComponent, VaultsComponent, AddEmployeComponent, PasswordComponent, AddBranchComponent, AddVaultComponent, ViewCollateralsComponent],
  imports: [
    CommonModule,
    MastersRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DemoNgZorroAntdModule
  ] 
})
export class MastersModule { }
