import { NgxPermissionsModule } from 'ngx-permissions';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { DashboardRoutingModule } from "./dashboard-routing.module";

/** Import any ng-zorro components as the module required except icon module */
import { NzButtonModule } from 'ng-zorro-antd/button';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { NgChartjsModule } from 'ng-chartjs';

/** Assign all ng-zorro modules to this array*/
const antdModule = [
    NzButtonModule,
]

@NgModule({
    imports: [
        SharedModule,
        DashboardRoutingModule,
        DemoNgZorroAntdModule,
        NgChartjsModule,
        NgxPermissionsModule.forChild(),
        ...antdModule
    ],
    exports: [],
    declarations: [
        DashboardComponent
    ]
})
export class DashboardModule { }
