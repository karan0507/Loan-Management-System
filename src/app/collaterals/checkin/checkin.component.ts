import { Component, OnInit } from '@angular/core';
import { Data } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';

@Component({
  selector: 'app-checkin',
  templateUrl: './checkin.component.html',
  styleUrls: ['./checkin.component.css']
})
export class CheckinComponent implements OnInit {
  // Card Variables:
  api_call_loader = {
    'listLoader': false,
    'accordian': false
  }
  isModalOpen: boolean = false
  isCheckPakage: boolean = false
  isDeletePickUp: boolean = false
  searchValue: any
  currentDistributorsDetail: any;
  switchValue: any;
  pickupPartner: any = [{ id: '101', name: 'Ruchit Shah' },
  { id: '102', name: 'Sanjit Pawar' },
  { id: '103', name: 'Rohan Singh' }]
  _currPartner: any;
  filterByStatus: any
  stageStatusList: any = []
  checkPageDataList: any = []
  collateralCheckinList: any = [
    { branch: 'Wadi', pickup_id: 'P-0001', no_distributor: '3', loans: '4', branch_name: 'Pune', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Pending', delivery_agent: 'Ruchit Shah' },
    { branch: 'Mumbai', pickup_id: 'P-0002', no_distributor: '4', loans: '5', branch_name: 'Wadi', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Completed', delivery_agent: 'Sanjit Pawar' },
    { branch: 'Pune', pickup_id: 'P-0003', no_distributor: '6', loans: '3', branch_name: 'Pune', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Pending', delivery_agent: 'Ruchit Shah' },
    { branch: 'Thane', pickup_id: 'P-0004', no_distributor: '8', loans: '7', branch_name: 'Wadi', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Scheduled', delivery_agent: 'Rohan Singh' },
    { branch: 'Mumbai', pickup_id: 'P-0005', no_distributor: '3', loans: '9', branch_name: 'Pune', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'In Transit', delivery_agent: 'Ruchit Shah' },
    { branch: 'Vasai', pickup_id: 'P-0006', no_distributor: '2', loans: '1', branch_name: 'Pune', schedule_date: '5th Nov 2022 / 04.00 PM', pickup_status: 'Pending', delivery_agent: 'Ruchit Shah' },

  ]
  checkinDataSet: any = [
    { collateral_id: 1, distributor_name: 'Tanishq', no_of_peices: '8', gross_weight: '4', serial_no: '4234231', loan_id: 'L-0023' },
    { collateral_id: 2, distributor_name: 'P&G', no_of_peices: '9', gross_weight: '8', serial_no: '4234231', loan_id: 'L-0021' },
    { collateral_id: 3, distributor_name: 'C-0002', no_of_peices: '7', gross_weight: '7', serial_no: '4234231', loan_id: 'L-231' },
    { collateral_id: 4, distributor_name: '', no_of_peices: '9', gross_weight: '5', serial_no: '4234231', loan_id: 'L-412' }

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

  constructor() { }

  handleCancel() {
    this.isModalOpen = false
  }

  ngOnInit(): void {
    this.getPickupData()
  }

  getPickupData(tableFilter?) {

  }

  resetFilters() {

  }

  getSwitchValue(data) {
    if (data?.status == 'Inactive') {
      this.switchValue = false;
    } else if (data?.status == 'Active') {
      this.switchValue = true
    }
    this.currentDistributorsDetail = data
    return this.switchValue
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

