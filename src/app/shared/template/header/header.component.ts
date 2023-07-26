
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from 'ng-zorro-antd/modal';
import { GlobalServicesService } from '../../services/global-services.service';
import { HttpService } from '../../services/http.service';
import { ThemeConstantService } from '../../services/theme-constant.service';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html'
})

export class HeaderComponent {
    profileImage = { label: 'Profile_Image', data: '' };
    firstName = { data: '' };
    lastName = { data: '' };
    searchVisible: boolean = false;
    quickViewVisible: boolean = false;
    isFolded: boolean;
    isExpand: boolean;
    userDetails: any
    _apiCallLoader: boolean = false
    checkImage: boolean = false;
    notificationCount:any;
    constructor(private themeService: ThemeConstantService, private globalFunction: GlobalServicesService, private http: HttpService, private message: NzMessageService,
        private router: Router, private modal: NzModalService) { }

    ngOnInit(): void {
        this.globalFunction.globalUserData.subscribe(res => {
            // this.userDetails = res?.user_details;
            // this.profileImage.data = res?.user_details?.profile_image;
            if (res) {
                this.checkImage = true;
                let localstorageData = JSON.parse(res)?.user_details;
                // this.profileDetails[0].data = localstorageData?.first_name;
                console.log(localstorageData);
                this.userDetails = localstorageData;
                this.firstName['data'] = localstorageData?.first_name;
                this.lastName['data'] = localstorageData?.last_name;
                this.profileImage.data = localstorageData?.profile_image ? localstorageData?.profile_image : '../assets/images/avatars/285655_user_icon.png';
                if (this.profileImage?.data?.length == 0) {
                    this.checkImage = false;
                }

            }
        },)
        // this.getLocalData();

        this.themeService.isMenuFoldedChanges.subscribe(isFolded => this.isFolded = isFolded);
        this.themeService.isExpandChanges.subscribe(isExpand => this.isExpand = isExpand);
    }
    // getLocalData(){
    //     if(localStorage.getItem('kvix_user_data')){
    //         let  localstorageData=  JSON.parse(localStorage.getItem('kvix_user_data')).user_details;
    //         // this.profileDetails[0].data = localstorageData?.first_name;
    //         this.userDetails=localstorageData;
    //         this.profileImage.data= localstorageData?.profile_image;
    //       }
    // }

    //  setImage(){

    //  }
    toggleFold() {
        this.isFolded = !this.isFolded;
        this.themeService.toggleFold(this.isFolded);
    }

    toggleExpand() {
        this.isFolded = false;
        this.isExpand = !this.isExpand;
        this.themeService.toggleExpand(this.isExpand);
        this.themeService.toggleFold(this.isFolded);
    }

    searchToggle(): void {
        this.searchVisible = !this.searchVisible;
    }

    quickViewToggle(): void {
        this.quickViewVisible = !this.quickViewVisible;
    }

    notificationList = [
        {
            title: 'You received a new message',
            time: '8 min',
            icon: 'mail',
            color: 'ant-avatar-' + 'blue'
        },
        {
            title: 'New user registered',
            time: '7 hours',
            icon: 'user-add',
            color: 'ant-avatar-' + 'cyan'
        },
        {
            title: 'System Alert',
            time: '8 hours',
            icon: 'warning',
            color: 'ant-avatar-' + 'red'
        },
        {
            title: 'You have a new update',
            time: '2 days',
            icon: 'sync',
            color: 'ant-avatar-' + 'gold'
        }
    ];

    // logout modal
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
    // close the Drawer
    onDrawerCancel(eventData: { value: boolean }) {
        this.quickViewVisible = eventData.value;
    }
    updateImageAdded(eventData: { value: string }) {
        this.profileImage.data = eventData.value;
    }


    isNotificationLoad : boolean = false;
    getNotificationList(){
        this.isNotificationLoad = true;
        let data = {'page':1,'limit':'30'}
        this.http.getIncomingNotificationList(data).subscribe((res:any)=>{
            if(res.success){
                this.isNotificationLoad = false;
                this.notificationList= res.data
            }else{
                this.isNotificationLoad = false;
            }
        })
    }
}
