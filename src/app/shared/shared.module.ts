// import { PrettyJsonModule } from 'angular2-prettyjson';
import { NgxJsonViewerModule } from 'ngx-json-viewer';
import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientJsonpModule, HttpClientModule } from '@angular/common/http';
import { RouterModule } from "@angular/router";
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { ThemeConstantService } from './services/theme-constant.service';
import { SearchPipe } from './pipes/search.pipe';
import { DemoNgZorroAntdModule } from '../ng-zorro-antd.module';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzModalService } from 'ng-zorro-antd/modal';
import { FilterPipe } from './pipes/filter.pipe';
import { DirtycheckGuard } from './services/dirtycheck.guard';
import { AllowOnlyNumberDirective } from './directives/allow-only-number.directive';
import { AvoidNumbersDirective } from './directives/avoid-numbers.directive';
import { SpecialCharacterDirective } from './directives/special-character.directive';
import { StatusChangeModalComponent } from './components/status-change-modal/status-change-modal.component';
// import { ConfirmDialogComponent } from './components/check-guard-modal/confirm-dialog/confirm-dialog.component';
import { AllowDecimalDirective } from './directives/allow-only-number-decimal.directive';
import { CollatralsImagesInvoiceComponent } from './components/collatrals-images-invoice/collatrals-images-invoice.component';


@NgModule({
    exports: [
        CommonModule,
        FormsModule,
        HttpClientModule,
        HttpClientJsonpModule,
        NzIconModule,
        PerfectScrollbarModule,
        SearchPipe,
        DemoNgZorroAntdModule,
        FilterPipe,
        AllowOnlyNumberDirective,
        AvoidNumbersDirective,
        SpecialCharacterDirective,
        StatusChangeModalComponent,
        AllowDecimalDirective,
        CollatralsImagesInvoiceComponent
    ],
    imports: [
        RouterModule,
        CommonModule,
        NzIconModule,
        NzToolTipModule,
        PerfectScrollbarModule,
        DemoNgZorroAntdModule,
        NzFormModule,
        FormsModule,
        ReactiveFormsModule,
        NzBadgeModule,
        NgxJsonViewerModule,
        // PrettyJsonModule
        // DemoNgZorroAntdModule
    ],
    declarations: [
        SearchPipe,
        FilterPipe,
        AllowOnlyNumberDirective,
        AvoidNumbersDirective,
        SpecialCharacterDirective,
        StatusChangeModalComponent,
        AllowDecimalDirective,
        CollatralsImagesInvoiceComponent,
        // ConfirmDialogComponent
    ],
    providers: [
        ThemeConstantService,
        DirtycheckGuard
    ]
})

export class SharedModule { }
