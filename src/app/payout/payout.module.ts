import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PayoutRoutingModule } from './payout-routing.module';
import { PayoutListComponent } from './payout-list/payout-list.component';


@NgModule({
  declarations: [PayoutListComponent],
  imports: [
    CommonModule,
    PayoutRoutingModule
  ]
})
export class PayoutModule { }
