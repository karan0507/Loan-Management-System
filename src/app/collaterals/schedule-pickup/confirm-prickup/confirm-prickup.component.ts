import { NzMessageService } from 'ng-zorro-antd/message';
import { Component, OnInit } from '@angular/core';
import { Data, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-confirm-prickup',
  templateUrl: './confirm-prickup.component.html',
  styleUrls: ['./confirm-prickup.component.css']
})
export class ConfirmPrickupComponent implements OnInit {
  currentPickupId :any;
  diburseList: any = []
  api_call_loader = {
    'listLoader': false,
  }
  total_count: 0
  dropPage = 1
  dropPageLimit = '30'
  dropDetails = [{ name: 'Pickup-ID', value: 'D-0001' }, { name: 'Branch-ID', value: 'B-0001' },
  { name: 'Branch Name', value: 'Wadi' }, { name: 'Delivery Partner', value: 'Ahmed' },
  { name: 'Date', value: '5th June 2022' }, { name: 'Start Time', value: '10 : 00 AM' }, { name: 'End Time', value: '2 : 00 PM' },
  { name: 'Time Taken', value: '12:00pm' }]

  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  valEndTime: any
  newEndTime: any
  startTime: number[] = []
  sInEndTime: any[]
  selectedHours: any

  constructor(private acRoute:ActivatedRoute, private message:NzMessageService) { }
  isConfirmLoading = {'btnLoader':false}
  ngOnInit(): void {
    this.acRoute.queryParams.subscribe((res:any)=>{
      if(res['id']){
       this.currentPickupId = res['id'];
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

  handleOk(){}
}
