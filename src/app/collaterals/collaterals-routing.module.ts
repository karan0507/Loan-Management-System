import { DropCollateralComponent } from './drop-collateral/drop-collateral.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DirtycheckGuard } from '../shared/services/dirtycheck.guard';
import { CheckinComponent } from './checkin/checkin.component';
import { CollateralsComponent } from './collaterals/collaterals.component';
import { DropComponent } from './drop/drop.component';
import { PickupComponent } from './pickup/pickup.component';
import { ScheduleDropComponent } from './schedule-drop/schedule-drop.component';
import { SchedulePickupComponent } from './schedule-pickup/schedule-pickup.component';
import { VaultTransferComponent } from './vault-transfer/vault-transfer.component';
import { ViewDeliveryComponent } from './view-delivery/view-delivery.component';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { ConfirmDropComponent } from './schedule-drop/confirm-drop/confirm-drop.component';

const routes: Routes = [

  {
    path: '',
    data: {
      parent: 'Collaterals',
      canActivate: [NgxPermissionsGuard],
      globalCommonData: {
        permissions: {
          only: 'view_collaterals',
          redirectTo: 'authentication/error-1'
        }
      },
      
    },
    children: [
      {
        path: 'collaterals',
        component: CollateralsComponent,
        data: {
          title: 'Collaterals list',
          parent: 'Collaterals',
          custom_url: 'collaterals/collaterals',
          globalCommonData: {
            hideBranchFilter: false,
            hidGlobalButton: true,
          },
        },
      },
      {
        path: 'pickup',
        component: PickupComponent,
        data: {
          title: 'Pickup',
          parent: 'Collaterals',
          custom_url: 'collaterals/pickup',
          canActivate: [NgxPermissionsGuard],
          globalCommonData: {
            hideBranchFilter: false,
            hidGlobalButton: false,
            btn_name: '+ Schedule Pickup',
            btn_url: '/collaterals/pickup/schedule-pickup',
            slug_name:'add_schedule_pickup',
            permissions: {
              only: 'view_pickup',
              redirectTo: 'authentication/error-1'
            }
          },
        }
      },
      {
        path: 'checkin',
        component: CheckinComponent,
        data: {
          title: 'Collateral Check-in',
          parent: 'Collaterals',
          custom_url: 'collaterals/checkin',
          globalCommonData: {
            hideBranchFilter: false,
            hidGlobalButton: true,
          },
        }
      },
      // {
      //   path: 'vault-transfer',
      //   component: VaultTransferComponent,
      //   data: {
      //     title: 'Vault Transfer',
      //     parent: 'Collaterals',
      //     custom_url: 'collaterals',
      //     globalCommonData: {
      //       hideBranchFilter: false,
      //       hidGlobalButton: true,
      //     },
      //   }
      // },
      {
        path: 'drop',
        component: DropComponent,
        data: {
          title: 'Drop',
          parent: 'Collaterals',
          custom_url: 'collaterals/drop',
          globalCommonData: {
            hideBranchFilter: false,
            hidGlobalButton: false,
            btn_name: '+ Schedule Drop',
            btn_url: '/collaterals/drop/schedule-drop',
            slug_name:'add_schedule_drop',
            permissions: {
              only: 'view_drop',
              redirectTo: 'authentication/error-1'
            }
          },
        }
      },
      {
        path: 'drop-request',
        component: DropCollateralComponent,
        data: {
          title: 'Drop Request',
          parent: 'Collaterals',
          custom_url: 'collaterals/drop-request',
          globalCommonData: {
            hideBranchFilter: true,
            hidGlobalButton: true,
          },
        }
      }
    ]
  },

  {
    path: '',
    data: {
      parent: 'Collaterals',
    },
    children: [
      {
        path: 'pickup',
        data: {
          title:'Pick Up',
          parent: 'Collaterals',
          custom_url: 'collaterals/pickup',
        },
        children: [
          {
            path: 'view-pickup',
            component: ViewDeliveryComponent,
            data: {
              title: 'View Pickup',
              parent: 'Collaterals',
              custom_url: 'collaterals',
              globalCommonData: {
                hideBranchFilter: false,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'edit-pickup',
            component: SchedulePickupComponent,
            data: {
              title: 'Edit Pickup',
              parent: 'Collaterals',
              custom_url: 'collaterals/pick-up/schedule-pickup',
              globalCommonData: {
                hideBranchFilter: false,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'schedule-pickup',
            component: SchedulePickupComponent,
            data: {
              title: 'Schedule Pickup',
              parent: 'Collaterals',
              custom_url: 'collaterals/pick-up/schedule-pickup',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          }
        ]
      },
    ]
  },
  {
    path: '',
    data: {
      parent: 'Collaterals',
    },
    children: [
      {
        path: 'drop',
        data: {
          title:'Drop',
          parent: 'Collaterals',
          custom_url: 'collaterals/drop',
        },
        children: [
          {
            path: 'view-drop',
            component: ViewDeliveryComponent,
            data: {
              title: 'View Drop',
              parent: 'Collaterals',
              custom_url: 'collaterals',
              globalCommonData: {
                hideBranchFilter: false,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'schedule-drop',
            component: ScheduleDropComponent, canDeactivate:[DirtycheckGuard],
            data: {
              title: 'Schedule Drop',
              parent: 'Collaterals',
              custom_url: 'collaterals/drop/schedule-drop',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          },
          {
            path: 'edit-drop',
            component: ScheduleDropComponent,
            data: {
              title: 'Edit Drop',
              parent: 'Collaterals',
              custom_url: 'collaterals/drop/edit-drop',
              globalCommonData: {
                hideBranchFilter: true,
                hidGlobalButton: true,
              },
            }
          }
        ]
      },
    ]
  },



  {
    path: '',
    data: {
      parent: 'Collaterals',
      custom_url: 'collaterals'
    },
    children: [
      {
        path: 'drop',
        data: {
          title:'Drop',
          parent: 'Collaterals',
          custom_url: 'drop',
        },
        children: [
          {
            path: 'schedule-drop',
            data: {
              title: 'Schedule Drop',
              parent: 'Collaterals',
              custom_url: '/schedule-drop',
            },
            children:[
              {
                path: 'confirm-drop',
                component: ConfirmDropComponent,
                data: {
                  title: 'Confirm Drop',
                  parent: 'Collaterals',
                  custom_url: '/confirm-drop',
                  globalCommonData: {
                    hideBranchFilter: false,
                    hidGlobalButton: true,
                  },
                }
              },
            ]
          },
         
        ]
      },
    ]
  },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CollateralsRoutingModule { }
