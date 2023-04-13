import { NotificationListComponent } from './notification-list/notification-list.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { FeedbackComponent } from './feedback/feedback.component';
import { AddEditNotificationComponent } from './add-edit-notification/add-edit-notification.component';

const routes: Routes = [
  {
    path: 'list',
    component: NotificationListComponent,
    canActivate: [NgxPermissionsGuard],
    data: {
      title: 'Notification List',
      parent: 'Notification',
      custom_url: 'notification/list',
      globalCommonData: {
        hideBranchFilter: true,
        hidGlobalButton: true,
      },
      permissions: {
        only: 'view_dashboard',
        redirectTo: 'authentication/error-1'
      }
    },
    children: []
  },
  {
    path: 'list',
    canActivate: [NgxPermissionsGuard],
    data: {
      title: 'Notification List',
      parent: 'Notification',
      custom_url: 'notification/list',
      globalCommonData: {
        hideBranchFilter: true,
        hidGlobalButton: true,
      },
      permissions: {
        only: 'view_dashboard',
        redirectTo: 'authentication/error-1'
      }
    },


    children: [
      {
        path: 'add-notification',
        component: AddEditNotificationComponent,
        canActivate: [NgxPermissionsGuard],
        data: {
          title: 'Add Notification',
          parent: 'Notification',
          custom_url: 'notification/add-notification',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
          },
          permissions: {
            only: 'view_dashboard',
            redirectTo: 'authentication/error-1'
          }
        },
        children: []
      },
      {
        path: 'edit-notification',
        component: AddEditNotificationComponent,
        canActivate: [NgxPermissionsGuard],
        data: {
          title: 'Edit Notification',
          parent: 'Notification',
          custom_url: 'notification/edit-notification',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
          },
          permissions: {
            only: 'view_dashboard',
            redirectTo: 'authentication/error-1'
          }
        },
        children: []
      }
    ]

  },


  {
    path: 'feedback',
    component: FeedbackComponent,
    canActivate: [NgxPermissionsGuard],
    data: {
      title: 'Feedback List',
      custom_url: 'notification/feedback',
      parent: 'Feedback ',
      globalCommonData: {
        hideBranchFilter: true,
        hidGlobalButton: true,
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
