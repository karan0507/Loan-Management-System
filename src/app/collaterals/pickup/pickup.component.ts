import { Component, OnInit } from '@angular/core';
import { Data } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
import {  Router } from '@angular/router';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-pickup',
  templateUrl: './pickup.component.html',
  styleUrls: ['./pickup.component.css']
})
export class PickupComponent implements OnInit {
  // Card Variables:
  api_call_loader = {
    'listLoader': false,
    'accordian': false
  }
  // TabIndex 
  selectedIndex = 0;
  status:string ='All';
  isModalOpen: boolean = false
  isCheckPakage: boolean = false
  isDeletePickUp: boolean = false
  searchValue: any
  pickupPartner: any = [{ id: '101', name: 'Ruchit Shah' },
  { id: '102', name: 'Sanjit Pawar' },
  { id: '103', name: 'Rohan Singh' }]
  _currPartner : any;
  filterByStatus: any
  stageStatusList: any = []
  checkPageDataList: any = []
  pickupDataset: any = [
    { region: 'Mumbai', pickup_id: 'P-0001', no_distributor: '3', loans: '4', branch_name: 'Pune', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Pending', pickup_person: 'Ruchit Shah' },
    { region: 'Mumbai', pickup_id: 'P-0002', no_distributor: '4', loans: '5', branch_name: 'Wadi', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Completed', pickup_person: 'Sanjit Pawar' },
    { region: 'Mumbai', pickup_id: 'P-0003', no_distributor: '6', loans: '3', branch_name: 'Pune', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Pending', pickup_person: 'Ruchit Shah' },
    { region: 'Mumbai', pickup_id: 'P-0004', no_distributor: '8', loans: '7', branch_name: 'Wadi', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Scheduled', pickup_person: 'Rohan Singh' },
    { region: 'Mumbai', pickup_id: 'P-0005', no_distributor: '3', loans: '9', branch_name: 'Pune', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'In Transit', pickup_person: 'Ruchit Shah' },
    { region: 'Mumbai', pickup_id: 'P-0006', no_distributor: '2', loans: '1', branch_name: 'Pune', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Pending', pickup_person: 'Ruchit Shah' },

  ]
  date: any
  currentCustomerData: any;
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
  total_count: any = 6
  page: any = 1
  globalPageSize: any = '30'


  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();

  constructor(private router: Router, private globalService:GlobalServicesService, private _http:HttpService) { }

  handleCancel() {
    this.isModalOpen = false
    this.isCheckPakage = false
    this.isDeletePickUp = false
  }

  viewDistTabs = [
    { id: 1, name: 'All' },
    { id: 2, name: 'In Transit' },
    { id: 3, name: 'Pending' },
    { id: 4, name: 'Scheduled' },
    { id: 5, name: 'Completed' },
    { id: 6, name: 'Cancelled' },

  ]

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

  // onTabChange(tab) {
  //   this.selectedIndex = tab?.index
  //   this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.selectedIndex } });
  // }

}

