import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from './../shared/shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NotificationsRoutingModule } from './notifications-routing.module';
import { NotificationListComponent } from './notification-list/notification-list.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { FeedbackComponent } from './feedback/feedback.component';
import { AddEditNotificationComponent } from './add-edit-notification/add-edit-notification.component';
import { NzSwitchModule } from 'ng-zorro-antd/switch';


@NgModule({
  declarations: [NotificationListComponent, FeedbackComponent, AddEditNotificationComponent],
  imports: [
    CommonModule,
    NotificationsRoutingModule,
    SharedModule,
    DemoNgZorroAntdModule,
    FormsModule,
    ReactiveFormsModule,
    NzSwitchModule
  ]
})
export class NotificationsModule { }
