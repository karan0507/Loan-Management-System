import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PayoutListComponent } from './payout-list/payout-list.component';

const routes: Routes = [
  {
    path: '',
    component: PayoutListComponent,
    data: {
      title: 'Payout',
      parent: 'Payout',
      globalCommonData:{
        hideBranchFilter : true,
        hidGlobalButton : true,
        },
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PayoutRoutingModule { }
