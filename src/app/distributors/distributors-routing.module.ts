import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DistributorsComponent } from './distributors/distributors.component';

const routes: Routes = [
  {
    path: '',
    component: DistributorsComponent,
    data: {
      title: 'Distributors',
      parent: 'Distributors'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DistributorsRoutingModule { }
