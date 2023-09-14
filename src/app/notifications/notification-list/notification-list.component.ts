import { ActivatedRoute, Data, Router } from '@angular/router';
import { GlobalServicesService } from './../../shared/services/global-services.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';
import * as saveAs from 'file-saver';
import { NzUploadFile } from 'ng-zorro-antd/upload';
import * as FileSaver from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-notification-list',
  templateUrl: './notification-list.component.html',
  styleUrls: ['./notification-list.component.css'],
  styles: [
    `
      nz-select {
        width: auto;
      }
    `
  ]
})
export class NotificationListComponent implements OnInit {
  selectedIndex = 'incoming_notification_list'
  page = 1
  globalPageSize = 30
  searchValue: any;
  total_count: any;
  notificationList: any = [];
  api_call_loader = { listLoader: false, button: false, templateLoader: false }

  isEdit = { 'template': false, 'scheduleNotification': false };
  _currFilter: any;

  // View Template
  isViewTemplate: boolean = false;
  is_sub_view: boolean = false;
  _currUsersList: any;
  _currentTemplateData: any;
  usersList: any = []
  isModalOpen: boolean = false;
  _currentFormModal: any;
  // Creating Template
  createTemplateForm: FormGroup
  // Creating Notification
  isScheduleNotificationModal: boolean = false;
  scheduleNotificationForm: FormGroup

  fileList: NzUploadFile[] = [];
  constructor(private http: HttpService, private message: NzMessageService, private fb: FormBuilder, public global: GlobalServicesService,
    private router: Router, private acRoute: ActivatedRoute, private modal: NzModalService) { }

  ngOnInit(): void {

    this.acRoute.queryParams.subscribe((res: any) => {
      if (res['tabSection']) {
        this.selectedIndex = res['tabSection'];
        if (this.selectedIndex == 'get_template_list') {
          this.getTemplateList();
        } else {
          this.getIncomingNotificationList();
        }
      } else {
        if (this.selectedIndex == 'get_template_list') {
          this.getTemplateList();
        } else {
          this.getIncomingNotificationList();
        }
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
    if (this._currFilter) {
      data['is_seen'] = this._currFilter;
    }
    let url;
    this.selectedIndex == 'incoming_notification_list' ? url = this.http.getIncomingNotificationList(data) : url = this.http.getScheduledNotificationList(data)
    url.subscribe((res: any) => {
      if (res.success) {
        this.notificationList = res.data;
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

  isTemplateEdit: boolean = false;
  curr_template_data: any;
  createNewForms(data?) {
    this.isModalOpen = true;
    if (this._currentFormModal == 'createTemplate') {
      this.curr_template_data = data;
      data ? this.isTemplateEdit = true : this.isTemplateEdit = false;
      this.createTemplateForm = this.fb.group({
        name: [(data?.name ? data?.name : ''), [Validators.required]],
        template: [(data?.template ? data?.template : ''), [Validators.required]],
      });

    } else if (this._currentFormModal == 'createNotification') {
      this.scheduleNotificationForm = this.fb.group({
        subject: [(data?.name ? data?.name : ''), [Validators.required]],
        notification_type_id: [(data?.notification_type_id ? data?.notification_type_id : ''), [Validators.required]],
        send_to_type: [data?.send_to_type ? data?.send_to_type : 'internal_user'],
        is_select_all: [data?.is_select_all ? data?.is_select_all : false],

        send_to_ids: [[]],
        is_mail: [(data?.type ? data?.type : false), [Validators.required]],
        is_notification: [(data?.type ? data?.type : false), [Validators.required]],
        schedule_date: [data?.schedule_date ? data?.schedule_date : '', [Validators.required]],
        file: ['']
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
      this.isLoading = true;
      data['is_active'] = 'True';
      this.http.getTemplateList(data).subscribe((res: any) => {
        if (res.success) {
          this.templateData = res.data;
          this.templateData = this.templateData.map(item => {
            return { ...item, loader: false }
          })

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
        this.api_call_loader['button'] = true;
        let formData = new FormData();
        if (this.isTemplateEdit) {
          formData.append('name', this.createTemplateForm.get('name').value)
          formData.append('template', this.createTemplateForm.get('template').value)
        }
        let url = this.isTemplateEdit ? this.http.editTemplateData(this.curr_template_data.id, formData) : this.http.addTemplate(this.createTemplateForm.value);
        url.subscribe((res: any) => {
          if (res.success) {
            this.message.success(res.message);
            this.api_call_loader['button'] = false
            this.isModalOpen = false;
            this.isTemplateModal = false;
            this.createTemplateForm.reset();
            this._currentFormModal = null;
            this.getTemplateList();
          } else {
            this.api_call_loader['button'] = false
            this.isModalOpen = false;
            this.createTemplateForm.reset();
            this._currentFormModal = null;
            this.getIncomingNotificationList();
          }
        }, err => {
          this.api_call_loader['button'] = false;
        })
      }
    } else if (this._currentFormModal == 'createNotification') {
      if (this.isEdit.scheduleNotification) { } else {
        console.log(this.scheduleNotificationForm.value);
        this.api_call_loader['button'] = true
        let formData = new FormData();
        formData.append('subject', this.scheduleNotificationForm.get('subject').value);
        formData.append('notification_type_id', this.scheduleNotificationForm.get('notification_type_id').value);

        this.scheduleNotificationForm.get('send_to_type').value ? formData.append('send_to_type', this.scheduleNotificationForm.get('send_to_type').value) : '';
        formData.append('is_select_all', this.scheduleNotificationForm.get('is_select_all').value);
        console.log(this.scheduleNotificationForm.get('send_to_ids').value?.length > 0)
        if (this.scheduleNotificationForm.get('send_to_ids').value?.length > 0) {
          formData.append('send_to_ids', JSON.stringify(Array.from(this.scheduleNotificationForm.get('send_to_ids').value)));
        }
        formData.append('is_mail', this.scheduleNotificationForm.get('is_mail').value ? 'True' : 'False');
        formData.append('is_notification', this.scheduleNotificationForm.get('is_notification').value ? 'True' : 'False')
        formData.append('schedule_date', moment(this.scheduleNotificationForm.get('schedule_date').value).format("YYYY-MM-DD HH:mm:ss"));
        this._currFile ? formData.append('file', this._currFile) : '';

        this.http.scheduleNotification(formData).subscribe((res: any) => {
          if (res.success) {
            this.message.success(res.message);
            this.api_call_loader['button'] = false;
            this.isModalOpen = false;
            this._currentFormModal = null;
            this.scheduleNotificationForm.reset();
            // console.log('');
            this.getIncomingNotificationList();
          } else {
            this.message.error(res.message);
            this.api_call_loader['button'] = false;
            this.isModalOpen = false;
            this._currentFormModal = null;
            this.scheduleNotificationForm.reset()
          }
        }, error => {
          this.api_call_loader['button'] = false;
          this.message.warning(error);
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
    this.searchValue = '';
    this.selectedIndex = event;
    this.page = 1;
    this.globalPageSize = 30;
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.selectedIndex } });
    if (this.selectedIndex == 'get_template_list') {
      this.getTemplateList();
    } else {
      this.getIncomingNotificationList();
    }

  }
  _currFile: any;
  beforeUploadName = (file: NzUploadFile): boolean => {
    console.log(file?.type);

    if (!((file?.type == 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'))) {
      this.fileList = [];
      this._currFile = null;
      this.message.error('Please check the file type')
      return false
    }
    this.fileList = [];
    this.fileList = this.fileList.concat(file);
    this._currFile = file;
    // this.generateBase64View(file)
    return false;
  };

  getSchedularDetails(id) { }

  onDownloadSample() {
    let file = this.scheduleNotificationForm.get('send_to_type').value == 'internal_user' ? '../../../assets/Imports/internal_user.xlsx' : (this.scheduleNotificationForm.get('send_to_type').value == 'distributor') ? '../../../assets/Imports/distributor_user.xlsx' : '../../../assets/Imports/role.xlsx';
    // this.global.exportMasterSectionModule(file,'Sample')
    FileSaver.saveAs(file, 'sample_file')
  }


  viewTemplateMessage() {
    let temp = this.templateData.find(element => element.id == this.scheduleNotificationForm.get('notification_type_id').value)
    this._currentTemplateData = temp?.template;
  }


  templateForm: FormGroup;
  // Template Data vars
  isTemplateModal: boolean = false;
  _currTemplateFilter: boolean = false;
  templatePage = 1;
  templateSize = 30;
  templateDataSet: any = [];
  getTemplateList(tableFilter?) {
    let data = {}
    this.api_call_loader['templateLoader'] = true;
    this.templatePage = tableFilter ? tableFilter?.pageIndex : this.templatePage;
    this.templateSize = tableFilter ? tableFilter?.pageSize : this.templateSize;
    data['page'] = this.templatePage;
    data['limit'] = this.templateSize;

    if (this._currTemplateFilter) {
      data['is_active'] = this._currTemplateFilter;
    }

    this.http.getTemplateList(data).subscribe((res: any) => {
      if (res.success) {
        let emp = res.data.map(item => { return { ...item, loader: false } });

        this.templateData = emp;
        console.log(this.templateData, "<==");
        this.api_call_loader['templateLoader'] = false;
      } else {
        this.templateData = []
        this.api_call_loader['templateLoader'] = false;
      }
    })

  }

  is_seen_status: boolean = false;
  toggleLoader: boolean = false;
  toggleLoader2: boolean = false;
  currUserIsSeenToggle: any = [];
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
        this.getIncomingNotificationList();
        statType == 'True' ? this.toggleLoader = false : this.toggleLoader2 = false;
      } else {
        statType == 'True' ? this.toggleLoader = false : this.toggleLoader2 = false;
      }
    })
  }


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

  switchLoader: boolean = false;
  toggleStatus(iterator, value, id) {
    this.templateData[iterator] ? this.templateData[iterator].loader = true : this.templateData[iterator].loader = false;

    this.modal.confirm({
      nzTitle: 'Are you sure ',  /*+ this.party_name + '?'*/
      nzContent: 'You want to update the status to ' + (value == true ? 'Active' : 'Inactive'),
      nzOkText: 'Yes, Proceed',
      nzOkType: 'primary',
      nzOkDanger: true,
      nzOnOk: () => this.templateToggle(iterator, value, id),
      nzCancelText: 'No',
      nzOnCancel: () => this.handleToggleModalCancel(iterator, value, id),
    });

  }

  handleToggleModalCancel(iterator, value, id) {
    this.templateData[iterator].loader = false;
    this.templateData[iterator].is_active = !value;
  }

  templateToggle(iterator, value, id) {
    let data = { 'is_active': value == true ? 'True' : 'False' };
    this.http.templateToggle(id, data).subscribe((res: any) => {
      if (res.success) {
        this.message.success(res.message);
        this.templateData[iterator] ? this.templateData[iterator].loader = false : '';
        this.getTemplateList();
      } else {
        this.templateData[iterator] ? this.templateData[iterator].loader = false : false;
        this.templateData[iterator] ? this.templateData[iterator].is_active = false : false;
      }
    })

  }

  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  expandSet = new Set<number>();
  updateCheckedSet(id: number, checked: boolean): void {
    if (checked) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
  }

  onCurrentPageDataChange(listOfCurrentPageData: Data[]): void {
    this.listOfCurrentPageData = listOfCurrentPageData;
    this.refreshCheckedStatus();
  }

  onItemChecked(id: number, checked: boolean): void {
    console.log(id);

    this.updateCheckedSet(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean): void {
    this.listOfCurrentPageData
      .filter(({ disabled }) => !disabled)
      .forEach(({ user_notification_id }) => this.updateCheckedSet(user_notification_id, checked));
    this.refreshCheckedStatus();
  }

  refreshCheckedStatus(): void {
    console.log(this.listOfCurrentPageData);
    const listOfEnabledData = this.listOfCurrentPageData.filter(({ disabled }) => !disabled);
    this.checked = listOfEnabledData.every(({ user_notification_id }) => this.setOfCheckedId.has(user_notification_id));
    this.indeterminate = listOfEnabledData.some(({ user_notification_id }) => this.setOfCheckedId.has(user_notification_id)) && !this.checked;
  }

  checked: boolean = false;
  _isUpdateStatus: false;
  updateStatus() {
    // this._isUpdateStatus = true;
    // this.http.updateMultipleStages(1).subscribe(res => {
    //       if (res?.success) {
    //             this.stageMasterList = res?.data
    //       }
    // })
  }


}
