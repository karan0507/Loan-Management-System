import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { BarcodesComponent } from './barcodes/barcodes.component';

const routes: Routes = [
  {
    path: '',
    component: BarcodesComponent,
    data: {
      title: 'Barcode',
      parent: 'Barcode',
      custom_url:'barcodes',
      canActivate: [NgxPermissionsGuard],
      globalCommonData:{
        hideBranchFilter : true,
        hidGlobalButton : true,
        permissions: {
          only: 'view_barcode',
          redirectTo: 'authentication/error-1'
      }
        },
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BarcodesRoutingModule { }
