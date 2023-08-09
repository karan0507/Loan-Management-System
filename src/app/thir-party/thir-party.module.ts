import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ThirPartyRoutingModule } from './thir-party-routing.module';
import { ThirPartyComponent } from './thir-party.component';


@NgModule({
  declarations: [ThirPartyComponent],
  imports: [
    CommonModule,
    ThirPartyRoutingModule
  ]
})
export class ThirPartyModule { }
