import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DropComponent } from './drop/drop.component';
import { PickUpComponent } from './pick-up/pick-up.component';
import { SchedulePickupComponent } from './pick-up/schedule-pickup/schedule-pickup.component';
import { ViewDeliveryStatusComponent } from './view-delivery-status/view-delivery-status.component';

const routes: Routes = [
  {
    path: '',
    data: {
      parent: 'Delivery'
    },
    children: [
      {
        path: 'pick-up',
        component: PickUpComponent,
        data: {
          title: 'Pick Up',
          parent: 'Delivery',
          globalCommonData:{
            hideBranchFilter : false,
            hidGlobalButton : false,
            btn_name: '+ Schedule Pickup',
            btn_url:'/delivery/pick-up/schedule-pickup'
            },
        },
        children: []
      },
      {
        path: 'drop',
        component: DropComponent,
        data: {
          title: 'Drop',
          parent: 'Delivery',
          globalCommonData:{
            hideBranchFilter : true,
            hidGlobalButton : false,
            btn_name: '+ Schedule Drop',
            btn_url:'/delivery/drop/schedule-drop'
            },
        },
        children: []
      }
    ]
  },
  {
    path: '',
    data: {
      parent: 'Delivery'
    },
    children: [
      {
        path: 'pick-up',
        data: {
          title: 'Pick Up',
          parent: 'Delivery',
          custom_url: 'delivery/pick-up'
        },
        children: [
          {
            path:'view-pickup',
            component:ViewDeliveryStatusComponent,
            data:{
              title:'View Pickup',
              parent:'Delivery',
              custom_url:'view-pickup',
              globalCommonData:{
                hideBranchFilter : true,
                hidGlobalButton : true,
                },
            },
            children:[]
          },
          {
            path:'schedule-pickup',
            component:SchedulePickupComponent,
            data:{
              title:'Schedule Pickup',
              parent:'Delivery',
              custom_url:'schedule-pickup',
              globalCommonData:{
                hideBranchFilter : true,
                hidGlobalButton : true,
                },
            },
            children:[]
          },
        ]
      },

      {
        path: 'drop',
        component: DropComponent,
        data: {
          title: 'Drop',
          parent: 'Delivery',
          custom_url: 'delivery/drop',
          globalCommonData:{
            hideBranchFilter : true,
            hidGlobalButton : true,
            },
        },
        children: []
      },
      {
        path: 'drop',
        data: {
          title: 'Drop',
          parent: 'Delivery',
          custom_url: 'delivery/drop'
        },
        children: [
          {
            path:'view-drop',
            component:ViewDeliveryStatusComponent,
            data:{
              title:'View Drop',
              parent:'Delivery',
              custom_url:'view-drop',
              globalCommonData:{
                hideBranchFilter : true,
                hidGlobalButton : true,
                },
            },
            children:[]
          },
          {
            path:'schedule-drop',
            component:SchedulePickupComponent,
            data:{
              title:'Schedule Drop',
              parent:'Delivery',
              custom_url:'schedule-drop',
              globalCommonData:{
                hideBranchFilter : true,
                hidGlobalButton : true,
                },
            },
            children:[]
          },
        ]
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeliveryRoutingModule { }
