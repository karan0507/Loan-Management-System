import { differenceInCalendarDays, setHours } from 'date-fns';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Data, Router, ActivatedRoute } from '@angular/router';
import { HttpService } from 'src/app/shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import * as moment from 'moment';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { format } from 'path';
// import { Observable } from 'rxjs';


@Component({
  selector: 'app-schedule-pickup',
  templateUrl: './schedule-pickup.component.html',
  styleUrls: ['./schedule-pickup.component.css']
})
export class SchedulePickupComponent implements OnInit, ComponentCanDeactivate {
  scheduclePickUpForm: FormGroup
  scheduleList: any[] = [];
  deliveryAgentList: any = []
  distributorFilter: any;
  valued: any
  arr: any

  valEndTime:any
  newEndTime:any
  finalstartDate: any
  startTime: number[] = []
  sInEndTime: any[]
  selectedHours: any

  branchList: any = [];
  diburseList: any = []
  distributorList: any[] = [
    { label: 'andheri', value: 'RS' },
    { label: 'goregaon', value: 'GS' }
  ];

  currBranchCode: any;
  api_call_loader = {
    'listLoader': false,
    'btnLoader': false
  }
  
  // pickup data values
  pickupPage:any = 1 
  pickupPageLimit: any = '30';
  total_count:any

  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  isDirty = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();

  isEdit: boolean = false;
  currPickupDetails: any;
  currDeliveryId: any;
  newFormat: any
  branchesList: any[];
  isLoading: boolean = false;
  // Starttime:any
  disabledDate = (current: Date): boolean =>
    // Can not select days before today and today
    differenceInCalendarDays(current, new Date()) < 0;

  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private router: Router,
    private acRoute: ActivatedRoute, public global: GlobalServicesService,) { }
  canDeactivate(): boolean {
    return false;
    // return !this.isDirty
  };
  ngOnInit(): void {
    this.pickupPage = 1
    this.pickupPageLimit = '30'

    this.scheduclePickUpForm = this.fb.group({
      branch: [null, [Validators.required]],
      pick_up_agent: [null, [Validators.required]],
      date: [null, [Validators.required]],
      starttime: [null, [Validators.required]],
      endtime: [null, [Validators.required]],
    })

    this.acRoute.queryParams.subscribe((res: any) => {
      if (res['id']) {
        this.currDeliveryId = res['id'];
        this.isEdit = true;
        this.getDeliveryDetails();
      }
    })

    // this.disabledtime()
  }


  getDeliveryDetails() {
    if (this.isEdit) {
      this.getBranches();
      this.getDeliveryPartner();
      this.getDisburseLoanList();

    }
    let data = {}
    data['delivery_type'] = "PICKUP";
    data['id'] = this.currDeliveryId;
    this.http.getDeliveryListPickDrop(data).subscribe((res: any) => {
      if (res?.success) {

        this.currPickupDetails = res?.data[0];
        const time = new Date();
        this.valued = this.currPickupDetails?.start_time
        let timeArr = this.valued.split(':');
        this.newFormat = new Date().setHours(timeArr[0], timeArr[1], timeArr[2], 0);
        // this.finalstartDate = new Date(this.newFormat);
        this.scheduclePickUpForm.get('branch').patchValue(this.currPickupDetails?.branch_name?.id)
        this.scheduclePickUpForm.get('pick_up_agent').patchValue(this.currPickupDetails?.delivery_agent?.id)
        this.scheduclePickUpForm.get('date').patchValue(this.currPickupDetails?.date)
        this.scheduclePickUpForm.get('starttime').patchValue(this.newFormat)
        let temp2 =  this.currPickupDetails?.end_time.split(':');
        this.valEndTime = this.currPickupDetails?.end_time
        let endTimeArr = this.valEndTime.split(':');
        this.newEndTime = new Date().setHours(endTimeArr[0], endTimeArr[1], endTimeArr[2], 0);
        this.scheduclePickUpForm.get('endtime').patchValue(this.newEndTime)
        // this.scheduclePickUpForm.get('endtime').patchValue(time.toLocaleString('en-GB'))
        
        

      }
      // (moment(this.currPickupDetails?.end_time).format("hh:mm:ss")).toDate()
    })
  }


  getDisburseLoanList(tableFilter?) {
    if (this.scheduclePickUpForm.get('branch').value == '' || this.scheduclePickUpForm.get('branch').value == null) {
      this.diburseList = []
      return;
    }
    this.api_call_loader['listLoader'] = true
    let data = {}
    data['delivery_type'] = "PICKUP"
    data['branch'] = this.scheduclePickUpForm.get('branch').value
    this.api_call_loader['listLoader'] = true;

    if (tableFilter) {
      this.pickupPage = tableFilter?.pageIndex;
      this.pickupPageLimit = tableFilter?.pageSize;
      data['page'] = this.pickupPage
      data['limit'] = this.pickupPageLimit
    }else {
      data['page'] = this.pickupPage
      data['limit'] = this.pickupPageLimit
    }
    if(this.distributorFilter){
      data['page'] = 1;
      data['distributor_firm'] = this.distributorFilter
    } 
   
   
    this.http.getDeliveryDisbursedLoanList(data).subscribe((res: any) => {
      if (res?.success) {

        this.diburseList = res?.data
        this.listOfCurrentPageData = this.diburseList
        this.total_count = res?.total_count
        this.onAllChecked(true)
        this.refreshCheckedStatus();
        this.api_call_loader['listLoader'] = false
      } else {
        this.api_call_loader['listLoader'] = false
      }
    })
  }


  getDeliveryPartner() {
    // if (!this.scheduclePickUpForm.get('branch').value) {
    //   return this.message.warning("No Branch selected")
    // }
    let data = {}
    data['page'] = 1;
    data['limit'] = 30;
    data['role'] = 9;
    this.isLoading = true;
    if (this.scheduclePickUpForm.get('branch').value) {
      data['filter_by_branch'] = this.scheduclePickUpForm.get('branch').value;
    }
    this.http.getEmployeeList(data).subscribe((res: any) => {
      if(res?.success){
        this.isLoading = false;
      this.deliveryAgentList = res?.data?.results
      }else {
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
        for(var i=0;i<this.distributors.length;i++){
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
    //find branch name from branch list in getbranches api
    let mybranchName = this.branchList.find(item => item.id == this.scheduclePickUpForm.value.branch)
    this.scheduleList.push({ ...this.scheduclePickUpForm.value, branchName: mybranchName.branch_name });

    let data = new FormData();
    data.append('branch', this.scheduclePickUpForm.get('branch').value ? this.scheduclePickUpForm.get('branch').value : '')
    data.append('delivery_agent', this.scheduclePickUpForm.get('pick_up_agent').value ? this.scheduclePickUpForm.get('pick_up_agent').value : 4)
    data.append('delivery_type', "PICKUP")

    data.append('start_time', this.scheduclePickUpForm.get('starttime').value ? moment(this.scheduclePickUpForm.get('starttime').value).format("YYYY-MM-DD h:mm:ss") : '')
    data.append('end_date', this.scheduclePickUpForm.get('endtime').value ? moment(this.scheduclePickUpForm.get('endtime').value).format("YYYY-MM-DD h:mm:ss") : '');
    data.append('date', this.scheduclePickUpForm.get('date').value ? moment(this.scheduclePickUpForm.get('date').value).format("YYYY-MM-DD") : '');

    data.append('disburse_loans', JSON.stringify(Array.from(this.setOfCheckedId)))
    this.api_call_loader['btnLoader'] = true;
    this.http.schedulePickupDrop(data).subscribe((res: any) => {
      if (res?.success) {
        this.api_call_loader['btnLoader'] = false;
        this.message.success(res?.message);
        this.router.navigateByUrl('/collaterals/pickup')
      } else {
        this.api_call_loader['btnLoader'] = false;
        this.message.error(res?.message)
      }
    }, error => {
      this.api_call_loader['btnLoader'] = false;
    })

  }


  // test() {
  //   console.log(new Date(this.scheduclePickUpForm.get('starttime').value));
  //   let disabledTime
  //   if (this.scheduclePickUpForm.get('starttime').value) {
  //     disabledTime = differenceInCalendarDays(this.scheduclePickUpForm.get('starttime').value, new Date()) < 0;
  //   }
  //   console.log(disabledTime);

  //   return disabledTime
  // }
  // disabledTime = (current: Date): boolean =>
  //   // Can not select days before today and today
  //   differenceInCalendarDays(new Date(this.scheduclePickUpForm.get('starttime').value), new Date()) > 0;
  disabledTime = ()=>{
    // moment(this.scheduclePickUpForm.get('starttime').value).format("H");
    let hours = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("H"));
    let arr=[];
    for(let i =0;i<hours;i++){
       arr.push(i);
    }
    return arr;
   
  }
  disabledMinutes=(hour:number)=>{
    let hours = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("H"));
    let minutes = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("mm"));
    let arr=[]; 
    if(hour===hours){
       for(let i=0;i<minutes;i++){
        arr.push(i);
       }
       return arr;
     } else{
      return [];
     }
    
  }
  disabledSeconds=(hour:number,minute : number)=>{
    let hours = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("H"));
    let minutes = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("mm"));
    let seconds = parseInt(moment(this.scheduclePickUpForm.get('starttime').value).format("ss"));
    let arr =[]
    if(hour===hours && minute===minutes){
       for(let i=0;i<=seconds;i++){
        arr.push(i);
        
       }
       return arr;
    } else{
    return [];}
    
  }
  
 
}
