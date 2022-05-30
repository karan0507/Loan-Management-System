import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MastersRoutingModule } from './masters-routing.module';
import { EmployeesComponent } from './employees/employees.component';
import { DeliveryPersonComponent } from './delivery-person/delivery-person.component';
import { BranchesComponent } from './branches/branches.component';
import { VaultsComponent } from './vaults/vaults.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [EmployeesComponent, DeliveryPersonComponent, BranchesComponent, VaultsComponent],
  imports: [
    CommonModule,
    MastersRoutingModule,
    ReactiveFormsModule,
    FormsModule,
  ]
})
export class MastersModule { }
