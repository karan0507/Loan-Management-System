import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LmsRoutingModule } from './lms-routing.module';
import { LoansComponent } from './loans/loans.component';
import { RepaymentsComponent } from './repayments/repayments.component';
import { AuthorizationPolicyComponent } from './authorization-policy/authorization-policy.component';
import { DisbursementComponent } from './disbursement/disbursement.component';
import { EscrowStatementComponent } from './escrow-statement/escrow-statement.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';


@NgModule({
  declarations: [LoansComponent, RepaymentsComponent, AuthorizationPolicyComponent, DisbursementComponent, EscrowStatementComponent],
  imports: [
    CommonModule,
    LmsRoutingModule,
    DemoNgZorroAntdModule
  ]
})
export class LmsModule { }
