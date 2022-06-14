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
          parent: 'Delivery'
        },
        children: []
      },
      {
        path: 'drop',
        component: DropComponent,
        data: {
          title: 'Drop',
          parent: 'Delivery'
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
          parent: 'Delivery'
        },
        children: [
          {
            path:'view-pickup',
            component:ViewDeliveryStatusComponent,
            data:{
              title:'View Pickup',
              parent:'Delivery',
              custom_url:''
            },
            children:[]
          },
          {
            path:'schedule-pickup',
            component:SchedulePickupComponent,
            data:{
              title:'Schedule Pickup',
              parent:'Delivery',
              custom_url:''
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
          parent: 'Delivery'
        },
        children: []
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeliveryRoutingModule { }
