import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Data } from '@angular/router';
import { HttpService } from 'src/app/shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';


@Component({
  selector: 'app-schedule-pickup',
  templateUrl: './schedule-pickup.component.html',
  styleUrls: ['./schedule-pickup.component.css']
})
export class SchedulePickupComponent implements OnInit {
  scheduclePickUpForm: FormGroup
  scheduleList: any[] = [];
  distributorFilter:any;
  branchList: any = [];


  distributorList:any[] = [
    {label: 'andheri', value: 'RS'},
    {label: 'goregaon', value: 'GS'}
  ];


  api_call_loader = {
    'listLoader': false
  }
  // 

  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  constructor(private fb: FormBuilder,private http: HttpService,private message: NzMessageService) { }

  ngOnInit(): void {
    this.scheduclePickUpForm = this.fb.group({
      branchid:['',Validators.required],
      branch: ['', [Validators.required]],
      pick_up_agent: ['',[Validators.required]],
      date: ['',[Validators.required]],
      starttime: ['',[Validators.required]],
      endtime: ['',[Validators.required]],
    })
  }
  getCollatralsList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if(this.distributorFilter){
      data['distributor_firm']=this.distributorFilter;
    }
    this.api_call_loader['listLoader'] = true;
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
    distributors:any[];
    getDistributors(){
      this.http.getDistributorsList().subscribe((res:any)=>{
        if (res?.success) {
          this.distributors = res?.data?.results;
        } else {
          this.message.error(res?.message);
        }
      })
    }

    getBranches() {
      this.http.getBranchList().subscribe((res: any) => {
        if (res?.success) {
          this.branchList = res?.data?.results;
          
          
        } else {
          this.message.error(res?.message);
        }
      })
    }

  saveDetails(){
    console.log(this.scheduclePickUpForm.value, "formValues");
    // console.log(this.branchList);
    console.log(this.branchList);
    this.scheduleList.push(this.scheduclePickUpForm.value);

    //  let mybranchName =  this.branchList.find(item => item.value == this.branchList[0].branch_name)
      // this.scheduleList.push({...this.scheduclePickUpForm.value, branchName: mybranchName.nzLabel});

    let mybranchName =  this.branchList.find(item => item.id == this.scheduclePickUpForm.value.branch)
    console.log(mybranchName, "scheduleList");
    this.scheduleList.push({...this.scheduclePickUpForm.value, branchName: mybranchName.branch_name});

  }
 
}
