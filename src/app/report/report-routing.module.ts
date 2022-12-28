import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ReportComponent } from './report/report.component';

const routes: Routes = [
  {
    path: '',
    component: ReportComponent,
    data: {
      title: 'Reports',
      parent: 'Reports',
      custom_url:'report',
      globalCommonData:{
        btn_name: '+ Add Report'
      }
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportRoutingModule { }
