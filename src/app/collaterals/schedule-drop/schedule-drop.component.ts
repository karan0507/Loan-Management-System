import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Data } from '@angular/router';
import { HttpService } from 'src/app/shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-schedule-drop',
  templateUrl: './schedule-drop.component.html',
  styleUrls: ['./schedule-drop.component.css']
})
export class ScheduleDropComponent implements OnInit {
  scheduclePickUpForm: FormGroup
  scheduleList: any[] = [];
  branchList: any = [];
  api_call_loader = {
    'listLoader': false
  }
  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  distributorList:any[] = [
    {label: 'andheri', value: 'RS'},
    {label: 'goregaon', value: 'GS'}
  ];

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
    console.log(this.scheduclePickUpForm.value);
    this.scheduleList.push(this.scheduclePickUpForm.value);
    let mybranchName =  this.branchList.find(item => item.id == this.scheduclePickUpForm.value.branch)
    console.log(mybranchName, "scheduleList");
    this.scheduleList.push({...this.scheduclePickUpForm.value, branchName: mybranchName.branch_name});

  }

}
