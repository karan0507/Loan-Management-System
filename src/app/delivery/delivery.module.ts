import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DeliveryRoutingModule } from './delivery-routing.module';
import { PickUpComponent } from './pick-up/pick-up.component';
import { DropComponent } from './drop/drop.component';


@NgModule({
  declarations: [PickUpComponent, DropComponent],
  imports: [
    CommonModule,
    DeliveryRoutingModule
  ]
})
export class DeliveryModule { }
