import { NotificationListComponent } from './notification-list/notification-list.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';

const routes: Routes = [
  {
    path: '',
    component: NotificationListComponent,
    canActivate: [NgxPermissionsGuard],
    data: {
        title: 'Notification',
        parent: 'Notification List',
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
