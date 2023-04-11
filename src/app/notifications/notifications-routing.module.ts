import { NotificationListComponent } from './notification-list/notification-list.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { FeedbackComponent } from './feedback/feedback.component';

const routes: Routes = [
  {
    path: 'list',
    component: NotificationListComponent,
    canActivate: [NgxPermissionsGuard],
    data: {
        title: 'Notification List',
        parent: 'Notification',
        custom_url: 'notification/list',
        globalCommonData:{
          hideBranchFilter : true,
          hidGlobalButton : true,
          },
        permissions: {
            only: 'view_dashboard',
            redirectTo: 'authentication/error-1'
        }
    }
},
{
  path: 'feedback',
  component: FeedbackComponent,
  canActivate: [NgxPermissionsGuard],
  data: {
      title: 'Feedback List',
      custom_url: 'notification/feedback',
      parent: 'Feedback ',
      globalCommonData:{
        hideBranchFilter : true,
        hidGlobalButton : true,
        },
      permissions: {
          only: 'view_dashboard',
          redirectTo: 'authentication/error-1'
      }
  }
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NotificationsRoutingModule { }
