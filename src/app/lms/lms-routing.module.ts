import { CommonViewComponent } from './common-view/common-view.component';
import { CommonActionsComponent } from './../distributors/common-actions/common-actions.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthorizationPolicyComponent } from './authorization-policy/authorization-policy.component';
import { DisbursementComponent } from './disbursement/disbursement.component';
import { EscrowStatementComponent } from './escrow-statement/escrow-statement.component';
import { LmsCalculationComponent } from './lms-calculation/lms-calculation.component';
import { AddLoanComponent } from './loans/add-loan/add-loan.component';
import { LoansComponent } from './loans/loans.component';
import { ViewLoanComponent } from './loans/view-loan/view-loan.component';
import { RepaymentsComponent } from './repayments/repayments.component';
import { TransactionComponent } from './transaction/transaction.component';
import { CashRemittanceComponent } from './cash-remittance/cash-remittance.component';
import { ViewCashRemittanceComponent } from './cash-remittance/view-cash-remittance/view-cash-remittance.component';
import { NgxPermissionsGuard } from 'ngx-permissions';
const routes: Routes = [
  {
    path: '',
    data: {
      parent: 'LMS',
      custom_url:'/lms',
    },
    children: [
      {
        path: 'loans',
        component: LoansComponent,
        data: {
          parent: 'LMS',
          title: 'Loans',
          custom_url:'loans',
          globalCommonData:{
            hideBranchFilter : false,
            hidGlobalButton : true,
            btn_name: '+ Add Loan',
            btn_url:'/lms/loans/add-loan/'
            },
        }
      },
      {
        path: 'repayments',
        component: RepaymentsComponent,
        data: {
          title: 'Repayments',
          parent: 'LMS',
          custom_url:'repayments',
          globalCommonData:{
            hideBranchFilter : false,
            hidGlobalButton : true,
            },
        }
      },
      {
        path: 'authorization-policy',
        component: AuthorizationPolicyComponent,
        data: {
          title: 'Authorization Policy',
          parent: 'LMS',
          custom_url:'authorization-policy',
          globalCommonData:{
            hideBranchFilter : true,
            hidGlobalButton : true,
            },
        }
      },
      {
        path: 'disbursement',
        component: DisbursementComponent,
        data: {
          title: 'Disbursement',
          parent: 'LMS',
          custom_url:'disbursement',
          globalCommonData:{
            hideBranchFilter : false,
            hidGlobalButton : true,
            },
        }
      },
      {
        path: 'cash-collection',
        component: CashRemittanceComponent,
        data: {
          title: 'Cash Collection',
          parent: 'LMS',
          custom_url:'cash-collection',
          globalCommonData:{
            hideBranchFilter : false,
            hidGlobalButton : true,
            },
        }
      },
      {
        path: 'escrow-statement',
        component: EscrowStatementComponent,
        data: {
          title: 'Escrow Statement',
          parent: 'LMS',
          custom_url:'escrow-statement',
          globalCommonData:{
            hideBranchFilter : true,
            hidGlobalButton : true,
            },
        }
      },
      {
        path: 'transaction',
        component: TransactionComponent,
        data: {
          title: 'Transaction',
          parent: 'LMS',
          custom_url:'transaction',
          globalCommonData:{
            hideBranchFilter : false,
            hidGlobalButton : true,
            },
        }
      },
      {
        path: 'lms-calculation',
        component: LmsCalculationComponent,
        data: {
          title: 'LMS Calculation',
          parent: 'LMS',
          globalCommonData:{
            hideBranchFilter : false,
            hidGlobalButton : true,
            },
        }
      },
    ]
  },

  {
    path: '',
    data: {
      parent: 'LMS',
    },
    children: [
      {
        path: 'loans',
        data: {
          title: 'Loans',
          parent: 'LMS',
          custom_url: 'lms/loans'
        },
        children: [
          // {
          //   path: 'add-loan',
          //   component: AddLoanComponent,
          //   data: {
          //     title: 'Add Loan',
          //     parent: 'LMS',
          //     custom_url: 'add-loan',
          //     globalCommonData:{
          //       hideBranchFilter : true,
          //       hidGlobalButton : true,
          //       },
          //   }
          // },
          {
            path: 'edit-loan',
            component: AddLoanComponent,
            data: {
              title: 'Edit Loan',
              parent: 'LMS',
              custom_url: 'edit-loan',
              globalCommonData:{
                hideBranchFilter : true,
                hidGlobalButton : true,
                },
            }
          },
          {
            path: 'loan-approval',
            component: AddLoanComponent,
            data: {
              title: 'Loan Approval',
              parent: 'LMS',
              custom_url: 'loan-approval',
              globalCommonData:{
                hideBranchFilter : true,
                hidGlobalButton : true,
                },
            }
          },
          {
            path: 'view-loan',
            component: ViewLoanComponent,
            data: {
              title: 'View Loan',
              parent: 'LMS',
              globalCommonData:{
                hideBranchFilter : true,
                hidGlobalButton : true,
                },
            }
          },
        ]
      },

      {
        path: 'cash-collection',
        data: {
          title: 'Cash Collection',
          parent: 'LMS',
          custom_url: 'lms/cash-collection'
        },
        children: [
          {
            path: 'view-cash-collection',
            component: ViewCashRemittanceComponent,
            data: {
              title: 'View Cash Collection',
              parent: 'LMS',
              globalCommonData:{
                hideBranchFilter : false,
                hidGlobalButton : true,
                },
            }
          }
          
         
        ]
      },
      {
        path: 'transaction',
        data: {
          title: 'Transaction',
          parent: 'LMS',
          custom_url: 'lms/transaction'
        },
        children: [
          {
            path: 'view-transaction',
            component: CommonViewComponent,
            data: {
              title: 'View Transaction',
              parent: 'LMS',
              globalCommonData:{
                hideBranchFilter : true,
                hidGlobalButton : true,
                },
            }
          }
        ]
      },
      {
        path: 'repayments',
        data: {
          title: 'Repayments',
          parent: 'LMS',
          custom_url: 'lms/repayments'
        },
        children: [
          {
            path: 'view-repayments',
            component: CommonViewComponent,
            data: {
              title: 'View Repayments',
              parent: 'LMS',
              globalCommonData:{
                hideBranchFilter : true,
                hidGlobalButton : true,
                },
            }
          }
          
         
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
