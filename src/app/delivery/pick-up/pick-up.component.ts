import { Component, OnInit } from '@angular/core';
import { Data } from '@angular/router';
import differenceInCalendarDays from 'date-fns/differenceInCalendarDays';

@Component({
  selector: 'app-pick-up',
  templateUrl: './pick-up.component.html',
  styleUrls: ['./pick-up.component.css']
})
export class PickUpComponent implements OnInit {
 // Card Variables:
 api_call_loader = {
  'listLoader': false,
  'accordian': false
}
isModalOpen: boolean = false
isCheckPakage : boolean = false
isDeletePickUp : boolean = false
searchValue: any
filterByStatus: any
stageStatusList: any = []
checkPageDataList: any = []
pickupDataset: any = [
  {region: 'Mumbai',pickup_id: 'XW901', no_distributor:'3',  loans: '7',  schedule_date:'2022-06-20' , pickup_status: 'Pending', rpickup_person:'Ruchit Shah'}
]
date: any
currentCustomerData : any;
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
  // 'Last Year': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 12), new Date(new Date().getFullYear(), new Date().getMonth(), 1)],
  'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
  // d.setMonth(d.getMonth() - 3);
};

// Modal Actions: 
isDeleteOpen: boolean = false

// Pagination
total_count: any
page: any = 1
globalPageSize: any


// Checked:
checked: boolean = false;
indeterminate: boolean = false;
listOfCurrentPageData: readonly Data[] = [];
setOfCheckedId = new Set<number>();

constructor() { }

handleCancel(){
this.isModalOpen = false
this.isCheckPakage = false
this.isDeletePickUp = false
}

ngOnInit(): void {
  this.getPickupData()
}

getPickupData(tableFilter?) {

}

resetFilters() {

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

customerActions(type, data) {
  if (type == 'delete') {
    this.isDeleteOpen = true
    this.currentCustomerData = data
  }
}

}

