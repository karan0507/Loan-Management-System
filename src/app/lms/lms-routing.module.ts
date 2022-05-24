import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthorizationPolicyComponent } from './authorization-policy/authorization-policy.component';
import { DisbursementComponent } from './disbursement/disbursement.component';
import { EscrowStatementComponent } from './escrow-statement/escrow-statement.component';
import { LoansComponent } from './loans/loans.component';
import { RepaymentsComponent } from './repayments/repayments.component';

const routes: Routes = [
  {
    path: 'loans',
    component: LoansComponent,
    data: {
      title: 'Loans',
      parent: 'LMS'
    }
  },
  {
    path: 'repayments',
    component: RepaymentsComponent,
    data: {
      title: 'Repayments',
      parent: 'LMS'
    }
  },
  {
    path: 'authorization-policy',
    component: AuthorizationPolicyComponent,
    data: {
      title: 'Authorization Policy',
      parent: 'LMS'
    }
  },
  {
    path: 'disbursement',
    component: DisbursementComponent,
    data: {
      title: 'Disbursement',
      parent: 'LMS'
    }
  },
  {
    path: 'escrow-statement',
    component: EscrowStatementComponent,
    data: {
      title: 'Escrow Statement',
      parent: 'LMS'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LmsRoutingModule { }
