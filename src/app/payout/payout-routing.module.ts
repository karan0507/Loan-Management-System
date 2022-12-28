import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { PayoutListComponent } from './payout-list/payout-list.component';

const routes: Routes = [
  {
    path: '',
    component: PayoutListComponent,
    data: {
      title: 'Payout',
      parent: 'Payout',
      custom_url:'payouts',
      canActivate: [NgxPermissionsGuard],
      globalCommonData:{
        hideBranchFilter : true,
        hidGlobalButton : true,
        permissions: {
          only: 'view_payout',
          redirectTo: 'authentication/error-1'
      }
        },
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PayoutRoutingModule { }
