import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
import * as saveAs from 'file-saver';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-edit-notification',
  templateUrl: './add-edit-notification.component.html',
  styleUrls: ['./add-edit-notification.component.css']
})
export class AddEditNotificationComponent implements OnInit {
  selectedIndex = 'incoming_notification_list'
  page = 1
  globalPageSize = 30
  searchValue: any;
  total_count: any;
  notificationList: any = [];
  api_call_loader = { listLoader: false, button: false }

  isEdit = { 'template': false, 'scheduleNotification': false };
  disabledDate = (current: Date): boolean =>
    // Can not select days before today and today
    differenceInCalendarDays(current, new Date()) > 0;
  customRanges = {
    Today: [new Date(), new Date()],
    'Last 7 days': [new Date().setDate(new Date().getDate() - 7), new Date()],
    'This Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1), new Date()],
    'Last Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 1), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 3 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 3), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 6 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 6), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'This Year': [new Date(new Date().getFullYear(), 0, 1), new Date()],
    'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
  };

  // View Template
  isViewTemplate: boolean = false;
  is_sub_view: boolean = false;
  _currUsersList: any;
  _currentTemplateData: any;

  isModalOpen: boolean = false;
  _currentFormModal: any;
  // Creating Template
  createTemplateForm: FormGroup
  // Creating Notification
  isScheduleNotificationModal: boolean = false;
  scheduleNotificationForm: FormGroup


  constructor(private http: HttpService, private message: NzMessageService, private fb: FormBuilder, public global: GlobalServicesService,
    private router: Router, private acRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res['tabSection']) {
        this.selectedIndex = res['tabSection'];
        this.getIncomingNotificationList();
      } else {
        this.getIncomingNotificationList();
      }
    })
  }

  getIncomingNotificationList(tableFilter?) {
    this.api_call_loader['listLoader'] = true;
    this.notificationList = []
    let data = {}
    if (this.searchValue) {
      data['keyword'] = this.searchValue
      this.page = 1
    }
    console.log(this.selectedIndex)
    this.page = tableFilter ? tableFilter?.pageIndex : this.page;
    this.globalPageSize = tableFilter ? tableFilter?.pageSize : this.globalPageSize;
    data['page'] = this.page
    data['limit'] = this.globalPageSize;
    let url;
    this.selectedIndex == 'incoming_notification_list' ? url = this.http.getIncomingNotificationList(data) : url = this.http.getScheduledNotificationList(data)
    url.subscribe((res: any) => {
      if (res.success) {
        this.notificationList = res.data
        this.total_count = res.total_count;
        this.api_call_loader['listLoader'] = false
      } else {
        this.api_call_loader['listLoader'] = false
      }
    }, error => {
      this.api_call_loader['listLoader'] = false
    })
  }

  resetFilters() {
    this.searchValue = '';
    this.page = 1;
    this.globalPageSize = 30;
    this.getIncomingNotificationList();
  }

  createNewForms(data?) {
    this.isModalOpen = true;
    if (this._currentFormModal == 'createTemplate') {
      this.createTemplateForm = this.fb.group({
        name: [(data?.name ? data?.name : ''), [Validators.required]],
        template: [(data?.template ? data?.template : ''), [Validators.required]],
      });

    } else if (this._currentFormModal == 'createNotification') {
      this.scheduleNotificationForm = this.fb.group({
        subject: [(data?.name ? data?.name : ''), [Validators.required]],
        notification_type_id: [(data?.notification_type_id ? data?.notification_type_id : ''), [Validators.required]],
        send_to_type: [data?.send_to_type ? data?.send_to_type : 'internal_user'],
        send_to_ids: [[], [Validators.required]],
        is_mail: [(data?.type ? data?.type : false), [Validators.required]],
        is_notification: [(data?.type ? data?.type : false), [Validators.required]],
        schedule_date: [data?.schedule_date ? data?.schedule_date : '', [Validators.required]]
      })
    }
    else { }
  }


  // get Template List
  templateData: any = [];
  internalUserList: any = []
  getMultipleListData(type, key?) {
    let data = {}
    data['page'] = 1;
    data['limit'] = 30;
    if (type == 'forTemplate') {
      this.isLoading = true
      this.http.getTemplateList(data).subscribe((res: any) => {
        if (res.success) {
          this.templateData = res.data;
          this.isLoading = false;

        }
      })
    } else if (type == 'forInternalUser') {
      this.isLoading = true
      this.http.getEmployeeList(data).subscribe((res: any) => {
        if (res?.success) {
          this.internalUserList = res?.data?.results;
          this.isLoading = false;
        }
      })
    }

  }
  isLoading: boolean = false;
  distributorList: any = []
  getDistributotrsList(search?) {
    this.isLoading = true
    let data = { 'page': 1, 'limit': 30 }
    if (search) {
      data['keyword'] = search
    }
    this.http.getDistributorsList(data).subscribe((res: any) => {
      this.distributorList = res?.data?.results;
      this.isLoading = false

    })
  }

  handleSubmit() {
    if (this._currentFormModal == 'createTemplate') {
      if (this.isEdit.template) { } else {
        console.log(this.createTemplateForm.value);
        this.api_call_loader['button'] = true
        this.http.addEditTemplates(this.createTemplateForm.value).subscribe((res: any) => {
          if (res.success) {
            this.message.success(res.message);
            this.api_call_loader['button'] = false
            this.isModalOpen = false;
            this.createTemplateForm.reset();
            this._currentFormModal = null;
          } else {
            this.api_call_loader['button'] = false
            this.isModalOpen = false;
            this.createTemplateForm.reset();
            this._currentFormModal = null;
          }
        })
      }
    } else if (this._currentFormModal == 'createNotification') {
      if (this.isEdit.scheduleNotification) { } else {
        console.log(this.scheduleNotificationForm.value);
        this.api_call_loader['button'] = true
        let formData = new FormData();
        formData.append('subject', this.scheduleNotificationForm.get('subject').value)
        formData.append('notification_type_id', this.scheduleNotificationForm.get('notification_type_id').value)
        formData.append('send_to_type', this.scheduleNotificationForm.get('send_to_type').value)
        formData.append('send_to_ids', JSON.stringify(Array.from(this.scheduleNotificationForm.get('send_to_ids').value)))
        formData.append('is_mail', this.scheduleNotificationForm.get('is_mail').value)
        formData.append('is_notification', this.scheduleNotificationForm.get('is_notification').value)
        formData.append('schedule_date', moment(this.scheduleNotificationForm.get('schedule_date').value).format("YYYY-MM-DD HH:mm:ss"));
        this.http.scheduleNotification(formData).subscribe((res: any) => {
          if (res.success) {
            this.message.success(res.message);
            this.api_call_loader['button'] = false;
            this.isModalOpen = false;
            this._currentFormModal = null;
            this.scheduleNotificationForm.reset()
          }
        })
      }
    }
  }

  onExportNotifications() {
    const generateloader = this.message.loading('Generating File..', { nzDuration: 0 }).messageId;
    this.http.exportNotificationsData().subscribe(res => {
      let date = moment(new Date()).format("YYYY-MM-DD HH:mm:ss")
      saveAs(res.data, `Notification` + date + `.xlsx`)
      this.message.remove(generateloader);

    })
  }

  tabChange(event) {
    this.selectedIndex = event;
    this.page = 1;
    this.globalPageSize = 30;
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.selectedIndex } });
    this.getIncomingNotificationList();
  }

  getSchedularDetails(id) { }

}
