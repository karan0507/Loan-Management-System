import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DeliveryRoutingModule } from './delivery-routing.module';
import { PickUpComponent } from './pick-up/pick-up.component';
import { DropComponent } from './drop/drop.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ViewDeliveryStatusComponent } from './view-delivery-status/view-delivery-status.component';
import { SchedulePickupComponent } from './pick-up/schedule-pickup/schedule-pickup.component';
import { ScheduleDropComponent } from './drop/schedule-drop/schedule-drop.component';
import { SharedModule } from '../shared/shared.module';
import { AgmCoreModule } from '@agm/core';


@NgModule({
  declarations: [PickUpComponent, DropComponent, ViewDeliveryStatusComponent, SchedulePickupComponent, ScheduleDropComponent],
  imports: [
    CommonModule,
    DeliveryRoutingModule,
    DemoNgZorroAntdModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    AgmCoreModule
  ]
})
export class DeliveryModule { }
