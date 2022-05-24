import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DropComponent } from './drop/drop.component';
import { PickUpComponent } from './pick-up/pick-up.component';

const routes: Routes = [
  {
    path: 'pick-up',
    component: PickUpComponent,
    data: {
      title: 'Pick Up',
      parent: 'Delivery'
    }
  },
  {
    path: 'drop',
    component: DropComponent,
    data: {
      title: 'Drop',
      parent: 'Delivery'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeliveryRoutingModule { }
