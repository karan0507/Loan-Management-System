import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BarcodesComponent } from './barcodes/barcodes.component';

const routes: Routes = [
  {
    path: '',
    component: BarcodesComponent,
    data: {
      title: 'Barcode',
      parent: 'Barcode'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BarcodesRoutingModule { }
