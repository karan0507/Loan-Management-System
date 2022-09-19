import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from 'ng-zorro-antd/modal';
import { GlobalServicesService } from '../../services/global-services.service';
import { HttpService } from '../../services/http.service';
import { ThemeConstantService } from '../../services/theme-constant.service';

@Component({
    selector: 'app-quick-view',
    templateUrl: './quick-view.component.html'
})

export class QuickViewComponent {
    @Input()
    profileImage : string;

    @Output() foldedDrawer = new EventEmitter<{ value: boolean }>();

    profileDetails = [
        { label: 'First Name', data: '', mobile: '', email: '' },
        { label: 'Last Name', data: '' },
        { label: 'Registered as', data: '' },
        { label: 'Mobile no.', data: '' },
        { label: 'Email-ID', data: '' },
    ]
    // isChangePassword : boolean = false;
    _apiCallLoader : boolean = false
    selectedHeaderColor: string;
    isSideNavDark: boolean;
    isFolded: boolean;
    isChangePassword: boolean = false;
    constructor(private themeService: ThemeConstantService, public globalFunction: GlobalServicesService,
        private modal: NzModalService, private http : HttpService, private router : Router, private message: NzMessageService) { }

    ngOnInit(): void {
        this.globalFunction.globalUserData.subscribe(res => {
            this.profileDetails[0].data = res?.user_details?.first_name;
            this.profileDetails[1].data = res?.user_details?.last_name;
            this.profileDetails[2].data = res?.user_details?.first_name;
            this.profileDetails[3].data = res?.user_details?.mobile;
            this.profileDetails[4].data = res?.user_details?.email;
            //this.profileImage.data = res?.user_details?.profile_image;
        })
        this.themeService.isMenuFoldedChanges.subscribe(isFolded => this.isFolded = isFolded);
        this.themeService.isSideNavDarkChanges.subscribe(isDark => this.isSideNavDark = isDark);
        this.themeService.selectedHeaderColor.subscribe(color => this.selectedHeaderColor = color);
    }

    changeHeaderColor() {
        this.themeService.changeHeaderColor(this.selectedHeaderColor)
    }

    toggleSideNavDark() {
        this.themeService.toogleSideNavDark(this.isSideNavDark);
    }

    toggleFold() {
        this.themeService.toggleFold(this.isFolded);
    }

   

    onCloseDrawer(){
       this.foldedDrawer.emit({
        value : false
       })
    }

    showLogoutModalConfirm(): void {
        this.modal.confirm({
            nzTitle: 'Are you sure ',  /*+ this.party_name + '?'*/
            nzContent: 'You want to logout',
            nzOkText: 'Yes, Logout',
            nzOkType: 'primary',
            nzOkDanger: true,
            nzOnOk: () => this.logoutUserFunction(),
            nzCancelText: 'No',
            nzOnCancel: () => console.log('Cancel')
        });
    }

    logoutUserFunction() {
        this._apiCallLoader = true
        this.modal.closeAll()
        this.http.logoutUserAPI().subscribe((res) => {
            // this.globalFunction.sendUserData(null);
            this.router.navigate(['/authentication/login']);
            this._apiCallLoader = false
            this.message.success(res?.message)
        }, (err) => {
            if (JSON.parse(localStorage.getItem('kvix_user_data'))) {
                this.router.navigate(['/authentication/login']);
            }
            this._apiCallLoader = false
        })
    }


    showChangePasswordModal(){
        this.isChangePassword = true;
    }

    changePassword(){
    
    }

    handleCancel() : void{
        this.isChangePassword=false;
    }
}

