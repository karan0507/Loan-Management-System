import { Component, OnInit } from '@angular/core';
import { Data } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns/esm';
import { HttpService } from 'src/app/shared/services/http.service';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {
  // Card Variables:
  api_call_loader = {
    'listLoader': false,
    'accordian': false
  }
  currStatus: any
  statusList: any = []


  searchValue: any
  filterByStatus: any
  stageStatusList: any = []
  customersDataset: any = []
  _currCountData: any = []
  page2: any
  globalPageSize2: any
  totalCount2: any
  title: any

  globalDateRangeFilterData: any = ''
  status: any
  globalBranchData: any;
  date: any
  currentCustomerData: any;
  currDistributor: any;
  distributorList: any = []
  applicationStatusList: any = [{}]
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
  isCountModal: boolean = false;
  // Pagination
  total_count: any
  page: any
  globalPageSize: any


  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();

  unsubscribeList = { 'branchId': null }
  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

  ngOnInit(): void {
    this.page = 1
    this.globalPageSize = '30';
    this.unsubscribeList['branchId'] = this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getCustomersData()
      }
      if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getCustomersData()

      }
    })
  }

  isExportLoading: boolean = false
  getCustomersData(tableFilter?, type?) {

    let data = {}
    if (this.globalBranchData) {
      data['branch'] = this.globalBranchData
    }
    if (this.currDistributor) {
      this.page = 1;
      data['distributor_firm'] = this.currDistributor
    }
    if (this.searchValue) {
      this.page = 1;
      data['keyword'] = this.searchValue
    }
    if (this.globalDateRangeFilterData?.length > 0) {
      this.page = 1;
      data['from_date'] = moment(this.globalDateRangeFilterData[0]).format("YYYY-MM-DD")
      data['to_date'] = moment(this.globalDateRangeFilterData[1]).format("YYYY-MM-DD")
    }
    if (this.currStatus) {
      this.page = 1;
      data['status_id'] = this.currStatus
    }
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (type == 'exportCustomer') {
      data['export_excel'] = 'True'
      this.isExportLoading = true
    } else {
      this.api_call_loader['listLoader'] = true
    }
    this.http.getCustomersList(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportCustomer') {
         this.global.lmsGlobalExportLists('Customer', res.data)
          this.message.success('Customer Data exported Successfully');
          this.isExportLoading = false
        } else {
          this.customersDataset = res?.data?.results
          this.total_count = res?.data?.total_count
          this.api_call_loader['listLoader'] = false
        }

      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
        this.isExportLoading = false
      }
    })
  }

  resetFilters() {
    this.page = 1
    this.searchValue = null;
    this.globalDateRangeFilterData = null;
    this.currDistributor = null;
    this.currStatus = null;
    this.getCustomersData();
  }
  isLoading: boolean = false;

  debounce: any
  getDistributorList(search?) {
    let data = { 'page': 1, 'limit': 30 }
    if (search) {
      data['keyword'] = search
    }
    clearTimeout(this.debounce);
    this.debounce = setTimeout(() => {
      this.isLoading = true;
      this.http.getDistributorsList(data).subscribe((res: any) => {
        if (res) {
          this.isLoading = false;
          this.distributorList = res?.data?.results
        }
      })
    }, 800);

  }

  handleCancel() {
    this.isCountModal = false;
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

  ngOnDestroy(): void {
    this.unsubscribeList['branchId']?.unsubscribe()
  }
}
