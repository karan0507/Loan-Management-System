import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Data, Router } from '@angular/router';
import { HttpService } from 'src/app/shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import * as moment from 'moment';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';
import { differenceInCalendarDays } from 'date-fns';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';

@Component({
  selector: 'app-schedule-drop',
  templateUrl: './schedule-drop.component.html',
  styleUrls: ['./schedule-drop.component.css']
})
export class ScheduleDropComponent implements OnInit, ComponentCanDeactivate {
  scheduclePickUpForm: FormGroup
  scheduleList: any[] = [];
  deliveryAgentList: any = []
  distributorFilter: any;
  isDirty = false;
  currDropId: any
  valued: any
  newFormat: any
  finalstartDate: any
  isEdit: boolean = false;
  isLoading: boolean = false;
  listLoanScheduled: any = []
  currDropDetails: any;
  branchList: any = [];
  diburseList: any = []
  distributorList: any[] = [
    { label: 'andheri', value: 'RS' },
    { label: 'goregaon', value: 'GS' }
  ];

  currBranchCode: any;
  api_call_loader = {
    'listLoader': false,
    'btnLoader':false
  }

  //drop data
  dropPage: any = 1
  dropPageLimit: any = '30';
  total_count: any

  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  valEndTime: any
  newEndTime: any
  startTime: number[] = []
  sInEndTime: any[]
  selectedHours: any
  disabledDate = (current: Date): boolean =>
    // Can not select days before today and today
    differenceInCalendarDays(current, new Date()) < 0;
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private router: Router, private acRoute: ActivatedRoute,
    public global: GlobalServicesService) { }

  canDeactivate(): boolean {
    return !this.isDirty
  };

  ngOnInit(): void {
    this.scheduclePickUpForm = this.fb.group({
      branch: ['', [Validators.required]],
      pick_up_agent: [null, [Validators.required]],
      date: [null, [Validators.required]],
      starttime: [null, [Validators.required]],
      endtime: [null, [Validators.required]],
    })

    this.acRoute.queryParams.subscribe((res: any) => {
      if (res['id']) {
        this.currDropId = res['id'];
        this.isEdit = true;
        this.getDropDetails();
      }
    })
    this.scheduclePickUpForm.get('branch').valueChanges.subscribe(data => {if(data){
      this.getDisburseLoanList();  
    }});
  }


  getDropDetails() {

    let data = {}
    data['delivery_type'] = "DROP"
    data['id'] = this.currDropId;
    this.http.getDeliveryListPickDrop(data).subscribe((res: any) => {
      if (res?.success) {
        this.currDropDetails = res?.data[0];
        this.currDropDetails.mapped_loans_disbursement.forEach(element => {
          this.listLoanScheduled.push(element);
        });

        const time = new Date();
        this.valued = this.currDropDetails?.start_time
        let timeArr = this.valued.split(':');
        this.newFormat = new Date().setHours(timeArr[0], timeArr[1], timeArr[2], 0);
        // this.finalstartDate = new Date(this.newFormat);
        this.scheduclePickUpForm.get('branch').patchValue(this.currDropDetails?.branch_name?.id)
        this.scheduclePickUpForm.get('pick_up_agent').patchValue(this.currDropDetails?.delivery_agent?.id)
        this.scheduclePickUpForm.get('date').patchValue(this.currDropDetails?.date)
        this.scheduclePickUpForm.get('starttime').patchValue(this.newFormat)
        this.valEndTime = this.currDropDetails?.end_time
        let endTimeArr = this.valEndTime.split(':');
        this.newEndTime = new Date().setHours(endTimeArr[0], endTimeArr[1], endTimeArr[2], 0);
        this.scheduclePickUpForm.get('endtime').patchValue(this.newEndTime)

      }

    })

    if (this.isEdit) {
      this.global.getDataForKeyEvent('branch', null);
      // this.getBranches();
      this.getDeliveryPartner();      
      // this.getDisburseLoanList();

    }
  }

  getDisburseLoanList(tableFilter?) {
    if(this.api_call_loader['listLoader']){return}
    this.api_call_loader['listLoader'] = true
    let data = {}
    data['delivery_type'] = "DROP"
    data['branch'] = this.scheduclePickUpForm.get('branch').value
    if (this.distributorFilter) {
      this.dropPage = 1;
      data['distributor_firm'] = this.distributorFilter
    }
    if (tableFilter) {
      this.dropPage = tableFilter?.pageIndex;
      this.dropPageLimit = tableFilter?.pageSize;
      data['page'] = this.dropPage
      data['limit'] = this.dropPageLimit
    } else {
      data['page'] = this.dropPage
      data['limit'] = this.dropPageLimit
    }

      // this.diburseList = 
    this.http.getDeliveryDisbursedLoanList(data).subscribe((res: any) => {
      if (res?.success) {
        this.diburseList = res?.data
        if (this.isEdit) {
          this.onAllChecked(false)
          this.refreshCheckedStatus();
          if (this.listLoanScheduled?.length > 0) {
            this.listLoanScheduled.forEach(element => {
              this.diburseList.push(element)
              this.onItemChecked(element.id, true)
            });
          }
        } else {
          this.onAllChecked(true)
          this.refreshCheckedStatus();
        }

        this.listOfCurrentPageData = this.diburseList
        this.total_count = res?.total_count

        this.api_call_loader['listLoader'] = false
      } else {
        this.api_call_loader['listLoader'] = false
      }
    })
  }


  getDeliveryPartner(search?) {

    let data = {}
    data['page'] = 1;
    data['limit'] = 30;
    data['role'] = 9;
    this.isLoading = true;
    if (this.scheduclePickUpForm.get('branch').value) {
      data['filter_by_branch'] = this.scheduclePickUpForm.get('branch').value;
    }
    if (search) {
      data['keyword'] = search;
    }
    this.http.getEmployeeList(data).subscribe((res: any) => {
      if (res?.success) {
        this.isLoading = false;
        this.deliveryAgentList = res?.data?.results
      } else {
        this.isLoading = false;
        this.message.error(res?.message)
      }

    })
  }


  // Table Dropdowns functions
  expandSet = new Set<number>();
  onExpandChange(id: number, checked: boolean, index?): void {

    if (checked) {
      this.expandSet.add(id);
      // this.getIdWiseData(this._currentId = id, index);
    } else {
      this.expandSet.delete(id);
    }
  }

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
    this.updateCheckedSet(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean): void {
    this.listOfCurrentPageData
      .filter(({ disabled }) => !disabled)
      .forEach(({ id }) => this.updateCheckedSet(id, checked));
    this.refreshCheckedStatus();
  }

  refreshCheckedStatus(): void {
    const listOfEnabledData = this.listOfCurrentPageData.filter(({ disabled }) => !disabled);
    this.checked = listOfEnabledData.every(({ id }) => this.setOfCheckedId.has(id));
    this.indeterminate = listOfEnabledData.some(({ id }) => this.setOfCheckedId.has(id)) && !this.checked;
  }

  // get distributors
  distributors: any[];
  getDistributors() {
    this.isLoading = true;
    this.http.getDistributorsList().subscribe((res: any) => {
      if (res?.success) {
        this.isLoading = false;
        this.distributors = res?.data?.results;
        for (var i = 0; i < this.distributors.length; i++) {
          this.distributorFilter = this.distributors[i].id
        }
      } else {
        this.isLoading = false;
        this.message.error(res?.message);
      }
    })
  }

  getBranches() {
    this.isLoading = true;
    this.http.getBranchList().subscribe((res: any) => {
      if (res?.success) {
        this.isLoading = false;
        this.branchList = res?.data?.results;
      } else {
        this.isLoading = false;
        this.message.error(res?.message);
      }
    })
  }

  saveDetails() {
    this.isDirty = false;
    // let data = new FormData();


    let data = new FormData();
    data.append('branch', this.scheduclePickUpForm.get('branch').value ? this.scheduclePickUpForm.get('branch').value : '')
    data.append('delivery_agent', this.scheduclePickUpForm.get('pick_up_agent').value ? this.scheduclePickUpForm.get('pick_up_agent').value : '')
    data.append('delivery_type', "DROP")

    data.append('start_time', this.scheduclePickUpForm.get('starttime').value ? moment(this.scheduclePickUpForm.get('starttime').value).format("YYYY-MM-DD HH:mm:ss") : '')
    data.append('end_date', this.scheduclePickUpForm.get('endtime').value ? moment(this.scheduclePickUpForm.get('endtime').value).format("YYYY-MM-DD HH:mm:ss") : '');
    data.append('date', this.scheduclePickUpForm.get('date').value ? moment(this.scheduclePickUpForm.get('date').value).format("YYYY-MM-DD") : '');

    data.append('disburse_loans', JSON.stringify(Array.from(this.setOfCheckedId)))
    this.api_call_loader['btnLoader'] = true;
    let url = this.isEdit ? this.http.editPickupDrop(this.currDropId, data) : this.http.schedulePickupDrop(data)
    url.subscribe((res: any) => {
      if (res?.success) {
        this.api_call_loader['btnLoader'] = false;
        this.message.success(res?.message);
        this.router.navigateByUrl('/collaterals/drop')
      } else {
        this.api_call_loader['btnLoader'] = false;
        this.message.error(res?.message)
      }
    }, error => {
      this.api_call_loader['btnLoader'] = false;
    })

  }

  disabledStartTime = () => {
    let arr = [];
     if (moment(this.scheduclePickUpForm.get('date').value).format("YYYY-MM-DD") == moment(new Date).format("YYYY-MM-DD")) {
      let hours = parseInt(moment(new Date()).format("H"));
      for (let i = 0; i <= hours; i++) {
        arr.push(i);
      }
    }
    return arr;
  }

  disabledTime = () => {
    let hours = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("H"));
    let arr = [];
    for (let i = 0; i < hours; i++) {
      arr.push(i);
    }
    return arr;

  }
  disabledMinutes = (hour: number) => {
    let hours = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("H"));
    let minutes = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("mm"));
    let arr = [];
    if (hour === hours) {
      for (let i = 0; i < minutes; i++) {
        arr.push(i);
      }
      return arr;
    } else {
      return [];
    }

  }
  disabledSeconds = (hour: number, minute: number) => {
    let hours = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("H"));
    let minutes = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("mm"));
    let seconds = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("ss"));
    let arr = []
    if (hour === hours && minute === minutes) {
      for (let i = 0; i < seconds; i++) {
        arr.push(i);
      }
      return arr;
    } else {
      return [];
    }

  }

}
