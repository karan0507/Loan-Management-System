import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CollateralsComponent } from './collaterals/collaterals.component';

const routes: Routes = [
  {
    path: '',
    component: CollateralsComponent,
    data: {
      title: 'Collaterals',
      parent: 'Collaterals'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CollateralsRoutingModule { }
