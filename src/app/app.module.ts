import { BrowserModule } from '@angular/platform-browser';
import { forwardRef, NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NZ_I18N, en_US } from 'ng-zorro-antd/i18n';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';

import { registerLocaleData, PathLocationStrategy, LocationStrategy } from '@angular/common';
import en from '@angular/common/locales/en';

import { AppRoutingModule } from './app-routing.module';
import { TemplateModule } from './shared/template/template.module';
import { SharedModule } from './shared/shared.module';

import { AppComponent } from './app.component';
import { CommonLayoutComponent } from './layouts/common-layout/common-layout.component';
import { FullLayoutComponent } from './layouts/full-layout/full-layout.component';

import { NgChartjsModule } from 'ng-chartjs';
import { ThemeConstantService } from './shared/services/theme-constant.service';
import { DemoNgZorroAntdModule } from './ng-zorro-antd.module';
import { NgxPermissionsModule } from 'ngx-permissions';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { CutomHttpInterceptor } from './shared/services/cutom-http.interceptor';
import { AgmCoreModule, AgmMarker, FitBoundsAccessor } from '@agm/core';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { privacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzSpinModule } from 'ng-zorro-antd/spin';

registerLocaleData(en);

@NgModule({
    declarations: [
        AppComponent,
        CommonLayoutComponent,
        FullLayoutComponent,
        privacyPolicyComponent,

    ],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        AppRoutingModule,
        NzBreadCrumbModule,
        TemplateModule,
        SharedModule,
        NgChartjsModule,
        DemoNgZorroAntdModule,
        Ng2SearchPipeModule,
        NzEmptyModule,
        NzSpinModule,
        NgxPermissionsModule.forRoot(),
        AgmCoreModule.forRoot({
            apiKey: 'AIzaSyD2q1ahFWH8_RSpuvIbzkLhJBwte5CqhYQ',
            libraries: ['places']
        }),
        CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
        ServiceWorkerModule.register('ngsw-worker.js', {
          enabled: environment.production,
          // Register the ServiceWorker as soon as the app is stable
          // or after 30 seconds (whichever comes first).
          registrationStrategy: 'registerWhenStable:30000'
        })
    ],
    providers: [
        { 
            provide: NZ_I18N,
            useValue: en_US, 
        },
        { provide: FitBoundsAccessor, useExisting: forwardRef(() => AgmMarker) },
        {
            provide: LocationStrategy, 
            useClass: PathLocationStrategy
        }
        ,  {
            provide: HTTP_INTERCEPTORS,
            useClass: CutomHttpInterceptor,
            multi: true
        },
        ThemeConstantService
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
