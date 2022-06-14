import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthorizationPolicyComponent } from './authorization-policy/authorization-policy.component';
import { DisbursementComponent } from './disbursement/disbursement.component';
import { EscrowStatementComponent } from './escrow-statement/escrow-statement.component';
import { AddLoanComponent } from './loans/add-loan/add-loan.component';
import { LoansComponent } from './loans/loans.component';
import { ViewLoanComponent } from './loans/view-loan/view-loan.component';
import { RepaymentsComponent } from './repayments/repayments.component';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'LMS'
    },
    children: [
      {
        path: 'loans',
        component: LoansComponent,
        data: {
          title: 'Loans',
          parent: 'lms'
        }
      },
      {
        path: 'repayments',
        component: RepaymentsComponent,
        data: {
          title: 'Repayments',
          parent: 'lms'
        }
      },
      {
        path: 'authorization-policy',
        component: AuthorizationPolicyComponent,
        data: {
          title: 'Authorization Policy',
          parent: 'lms'
        }
      },
      {
        path: 'disbursement',
        component: DisbursementComponent,
        data: {
          title: 'Disbursement',
          parent: 'lms'
        }
      },
      {
        path: 'escrow-statement',
        component: EscrowStatementComponent,
        data: {
          title: 'Escrow Statement',
          parent: 'lms'
        }
      },
    ]
  },

  {
    path: '',
    data: {
      title: 'LMS'
    },
    children: [
      {
        path: 'loans',
        data: {
          title: 'Loans',
          parent: 'lms'
        },
        children: [
          {
            path: 'add-loan',
            component: AddLoanComponent,
            data: {
              title: 'Add Loan',
              parent: 'loans'
            }
          },
          {
            path: 'edit-loan',
            component: AddLoanComponent,
            data: {
              title: 'Edit Loan',
              parent: 'loans'
            }
          },
          {
            path: 'view-loan',
            component: ViewLoanComponent,
            data: {
              title: 'View Loan',
              parent: 'loans'
            }
          },
        ]
      }
    ]
  }
  



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LmsRoutingModule { }
