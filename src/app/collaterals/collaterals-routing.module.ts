import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CollateralsComponent } from './collaterals/collaterals.component';

const routes: Routes = [
  {
    path: '',
    component: CollateralsComponent,
    data: {
      title: 'Collaterals list',
      parent: 'Collaterals',
      custom_url: 'collaterals',
      globalCommonData: {
        hideBranchFilter: false,
        hidGlobalButton: true,
      },
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CollateralsRoutingModule { }
