import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfileRoutingModule } from './profile-routing.module';
import { SettingsComponent } from './settings/settings.component';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';


@NgModule({
  declarations: [SettingsComponent],
  imports: [
    CommonModule,
    ProfileRoutingModule,
    DemoNgZorroAntdModule
  ]
})
export class ProfileModule { }
