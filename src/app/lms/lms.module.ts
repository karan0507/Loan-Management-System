import { NgChartjsModule } from 'ng-chartjs';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxPermissionsModule } from 'ngx-permissions';

import { LmsRoutingModule } from './lms-routing.module';
import { LoansComponent } from './loans/loans.component';
import { RepaymentsComponent } from './repayments/repayments.component';
import { AuthorizationPolicyComponent } from './authorization-policy/authorization-policy.component';
import { DisbursementComponent } from './disbursement/disbursement.component';
import { EscrowStatementComponent } from './escrow-statement/escrow-statement.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { AddLoanComponent } from './loans/add-loan/add-loan.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ViewLoanComponent } from './loans/view-loan/view-loan.component';
import { TransactionComponent } from './transaction/transaction.component';
import { LmsCalculationComponent } from './lms-calculation/lms-calculation.component';
import { ThemeConstantService } from '../shared/services/theme-constant.service';
import { CashRemittanceComponent } from './cash-remittance/cash-remittance.component';
import { ViewCashRemittanceComponent } from './cash-remittance/view-cash-remittance/view-cash-remittance.component';
import { CommonViewComponent } from './common-view/common-view.component';
import { SharedModule } from '../shared/shared.module';
import { TransactionTableComponent } from './loans/view-loan/transaction-table/transaction-table.component';
import { CollateralsTableComponent } from './loans/view-loan/collaterals-table/collaterals-table.component';
import { PackegeTableComponent } from './loans/view-loan/packege-table/packege-table.component';
import { LoanActionsComponent } from './loans/add-loan/loan-actions/loan-actions.component';


@NgModule({
  declarations: [LoansComponent, RepaymentsComponent, AuthorizationPolicyComponent, DisbursementComponent, EscrowStatementComponent, AddLoanComponent, ViewLoanComponent, TransactionComponent, LmsCalculationComponent, CashRemittanceComponent, ViewCashRemittanceComponent, CommonViewComponent, TransactionTableComponent, CollateralsTableComponent, PackegeTableComponent, LoanActionsComponent],
  imports: [
    CommonModule, 
    LmsRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DemoNgZorroAntdModule,
    NgChartjsModule,
    SharedModule,
    NgxPermissionsModule,
  ],
  providers:[ThemeConstantService]
})
export class LmsModule { }
