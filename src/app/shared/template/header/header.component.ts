
import { Component } from '@angular/core';
import { Data, Router } from '@angular/router';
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
    notificationCount: any;
    constructor(private themeService: ThemeConstantService, private globalFunction: GlobalServicesService, private http: HttpService, private message: NzMessageService,
        private router: Router, private modal: NzModalService) { }
    unseen_notification_count = 0
    ngOnInit(): void {
        this.globalFunction.globalUserData.subscribe(res => {
            // this.userDetails = res?.user_details;
            // this.profileImage.data = res?.user_details?.profile_image;
            if (res) {
                this.checkImage = true;
                this.unseen_notification_count = JSON.parse(res)?.unseen_notification_count;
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

    notificationList = [];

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

    is_notification = () => {
        this.isNotificationLoad
    }

    isNotificationLoad: boolean = false;
    getNotificationList() {
        this.isNotificationLoad = true;
        let data = { 'page': 1, 'limit': '30' }
        this.http.getIncomingNotificationList(data).subscribe((res: any) => {
            if (res.success) {
                this.isNotificationLoad = false;
                let temp = res.data.map(item => { return { ...item, is_read: false } })
                this.notificationList = res.data
            } else {
                this.isNotificationLoad = false;
            }
        })
    }


    onItemChecked(id: number, checked: boolean): void {
        console.log(id);

        this.updateCheckedSet(id, checked);
        this.refreshCheckedStatus();
    }

    allChecked: boolean;
    indeterminate = true;
    checkOptionsOne = [
        { label: 'Apple', value: 'Apple', checked: true },
        { label: 'Pear', value: 'Pear', checked: false },
        { label: 'Orange', value: 'Orange', checked: false }
    ];

    updateAllChecked(): void {

        this.indeterminate = false;
        if (this.allChecked) {
            this.checkOptionsOne = this.checkOptionsOne.map(item => ({
                ...item,
                checked: true
            }));

            this.notificationList.forEach(element => {
                element.is_read = true;
            });
        } else {
            this.checkOptionsOne = this.checkOptionsOne.map(item => ({
                ...item,
                checked: false
            }));

            this.notificationList.forEach(element => {
                element.is_read = false;
            });
        }
    }

    updateSingleChecked(): void {
        if (this.checkOptionsOne.every(item => !item.checked)) {
            this.allChecked = false;
            this.indeterminate = false;
        } else if (this.checkOptionsOne.every(item => item.checked)) {
            this.allChecked = true;
            this.indeterminate = false;
        } else {
            this.indeterminate = true;
        }
    }

    listOfCurrentPageData: readonly Data[] = [];
    onCurrentPageDataChange(listOfCurrentPageData: Data[]): void {
        this.listOfCurrentPageData = listOfCurrentPageData;
        this.refreshCheckedStatus();
    }

    checked: boolean = false;
    setOfCheckedId = new Set<number>();
    expandSet = new Set<number>();
    updateCheckedSet(id: number, checked: boolean): void {
        if (checked) {
            this.setOfCheckedId.add(id);
        } else {
            this.setOfCheckedId.delete(id);
        }
    }

    refreshCheckedStatus(): void {
        console.log(this.listOfCurrentPageData);
        const listOfEnabledData = this.listOfCurrentPageData.filter(({ disabled }) => !disabled);
        // this.checked = listOfEnabledData.every(({ user_notification_id }) => this.setOfCheckedId.has(user_notification_id));
        // this.indeterminate = listOfEnabledData.some(({ user_notification_id }) => this.setOfCheckedId.has(user_notification_id)) && !this.checked;
    }


    updateIsSeenStatus_Inc_Notification(statType?) {
        let data = {}
        statType == 'True' ? this.toggleLoader = true : this.toggleLoader2 = true;
        console.log(JSON.stringify(Array.from((this.setOfCheckedId))));
        // return
        data['user_notification_list'] = Array.from(this.setOfCheckedId);
        data['is_seen_status'] = statType;
        this.http.updateIsSeen_Status_Inc(data).subscribe((res: any) => {
            if (res.success) {
                this.message.success(res.message);
                this.setOfCheckedId.clear();
                this.getNotificationList();
                statType == 'True' ? this.toggleLoader = false : this.toggleLoader2 = false;
            } else {
                statType == 'True' ? this.toggleLoader = false : this.toggleLoader2 = false;
            }
        })
    }

    is_seen_status: boolean = false;
    toggleLoader: boolean = false;
    toggleLoader2: boolean = false;


    showConfirmModal(statType?): void {
        this.modal.confirm({
            nzTitle: 'Are you sure ',  /*+ this.party_name + '?'*/
            nzContent: statType == 'True' ? 'Mark the notifications as read ' : 'Mark the notifications as Unread ',
            nzOkText: 'Yes, Proceed',
            nzOkType: 'primary',
            nzOkDanger: true,
            nzOnOk: () => this.updateIsSeenStatus_Inc_Notification(statType),
            nzCancelText: 'No',
            nzOnCancel: () => console.log('Cancel')
        });
    }
}
