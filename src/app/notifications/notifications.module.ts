import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from './../shared/shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NotificationsRoutingModule } from './notifications-routing.module';
import { NotificationListComponent } from './notification-list/notification-list.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { FeedbackComponent } from './feedback/feedback.component';


@NgModule({
  declarations: [NotificationListComponent, FeedbackComponent],
  imports: [
    CommonModule,
    NotificationsRoutingModule,
    SharedModule,
    DemoNgZorroAntdModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class NotificationsModule { }
