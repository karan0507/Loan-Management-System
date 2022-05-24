import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LendersComponent } from './lenders/lenders.component';

const routes: Routes = [
  {
    path: '',
    component: LendersComponent,
    data: {
      title: 'Lenders',
      parent: 'Lenders'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LendersRoutingModule { }
