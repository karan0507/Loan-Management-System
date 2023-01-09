import { CalendarModule } from 'angular-calendar';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';

import { CollateralsRoutingModule } from './collaterals-routing.module';
import { CollateralsComponent } from './collaterals/collaterals.component';
import { PickupComponent } from './pickup/pickup.component';
import { DropComponent } from './drop/drop.component';
import { ViewDeliveryComponent } from './view-delivery/view-delivery.component';
import { SchedulePickupComponent } from './schedule-pickup/schedule-pickup.component';
import { ScheduleDropComponent } from './schedule-drop/schedule-drop.component';
import { VaultTransferComponent } from './vault-transfer/vault-transfer.component';
import { CheckinComponent } from './checkin/checkin.component';
import { AgmCoreModule } from '@agm/core';
import { SharedModule } from '../shared/shared.module';
import { DropCollateralComponent } from './drop-collateral/drop-collateral.component';
import { NgxPermissionsModule } from 'ngx-permissions';
import { ConfirmDropComponent } from './schedule-drop/confirm-drop/confirm-drop.component';
import { ConfirmPrickupComponent } from './schedule-pickup/confirm-prickup/confirm-prickup.component';
import { CalendarViewComponent } from './calendar-view/calendar-view.component';
// import { InvoiceComponent } from './collaterals/invoice-component/invoice.component';
// import { ImagesComponent } from './collaterals/images-component/images.component';


@NgModule({
  declarations: [CollateralsComponent, PickupComponent, DropComponent, ViewDeliveryComponent, SchedulePickupComponent, ScheduleDropComponent, VaultTransferComponent, CheckinComponent, DropCollateralComponent, ConfirmDropComponent, ConfirmPrickupComponent, CalendarViewComponent],
  imports: [
    CommonModule,
    CollateralsRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DemoNgZorroAntdModule,
    SharedModule,
    AgmCoreModule,
    CalendarModule,
    NgxPermissionsModule
  ]
})
export class CollateralsModule { }
