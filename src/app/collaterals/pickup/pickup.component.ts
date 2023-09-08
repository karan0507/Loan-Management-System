import { NzMessageService } from 'ng-zorro-antd/message';
import { Component, OnInit } from '@angular/core';
import { Data, ActivatedRoute } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
import { Router } from '@angular/router';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import * as moment from 'moment';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-pickup',
  templateUrl: './pickup.component.html',
  styleUrls: ['./pickup.component.css']
})
export class PickupComponent implements OnInit {
  // Card Variables:
  api_call_loader = {
    'listLoader': false,
    'accordian': false,
    'btnLoader': false
  }
  // TabIndex 
  selectedIndex = 0;
  status: string = 'All';
  isModalOpen: boolean = false
  isCheckPakage: boolean = false
  isDeletePickUp: boolean = false
  searchValue: any
  pickupPartner: any = []
  _currPartner: any;
  filterByStatus: any
  stageStatusList: any = []
  checkPageDataList: any = []
  pickupDataset: any = []
  date: any
  currentCustomerData: any;
  currDistributor: any;
  distributorList: any = [];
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
    'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
  };

  // Modal Actions: 
  isDeleteOpen: boolean = false

  // Pagination
  total_count: any;
  page: any = 1
  globalPageSize: any = '30'
  currDeliveryAgent: any;
  tabSets: any = []
  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();

  globalBranchData: any;
  isLoading: boolean = false;

  unsubscribeList = { 'branchId': null };

  // Calendar View
  viewDate = new Date()
  events: any
  isCalendarView: boolean = false;
  constructor(private router: Router, private acroute: ActivatedRoute, public globalService: GlobalServicesService, private _http: HttpService,
    private message: NzMessageService) { }

  ngOnInit(): void {
    this.getTabSets();
    // this.getPickupData()
    this.acroute.queryParams.subscribe((res: any) => {
      if (res['tabSection']) {
        this.selectedIndex = Number(res['tabSection'])
      } else {
        this.selectedIndex = 0
      }
    })
    this.unsubscribeList['branchId'] = this.globalService.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getPickupData()
      }
      if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getPickupData()

      }
    })
  }

  getTabSets() {
    let data = { status: 'for_pickup' }
    this._http.getStatusForActions(data).subscribe((res: any) => {
      this.tabSets = res?.data;
    })
  }

  isExportLoading: boolean = false;
  getPickupData(tableFilter?, type?) {

    let data = {}
    if (this.globalBranchData) {
      data['filter_by_branch'] = this.globalBranchData
    }
    if (this.selectedIndex) {
      data['stakeholder_status'] = JSON.stringify(Array.from([this.selectedIndex]));
    }
    if (this.searchValue) {
      this.page = 1;
      data['search_param'] = this.searchValue
    }
    if (this.date?.length > 0) {
      this.page = 1;
      data['start_date'] = moment(this.date[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.date[1]).format("YYYY-MM-DD")
    }
    data['delivery_type'] = "PICKUP"
    if (this._currPartner) {
      this.page = 1;
      data['delivery_agent'] = this._currPartner
    }
    if (this.currDistributor) {
      this.page = 1;
      data['distributor_firm'] = this.currDistributor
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
    if (type == 'exportPickup') {
      this.isExportLoading = true
      data['export_excel'] = 'True'
    } else {
      this.api_call_loader['listLoader'] = true
    }
    this._http.getDeliveryListPickDrop(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportPickup') {
          FileSaver.saveAs(res.data, 'Pickup.csv');
          this.message.success('Pickup Data exported Successfully');
        } else {
          this.pickupDataset = res?.data
          this.total_count = res?.total_count
          this.api_call_loader['listLoader'] = false
        }
        this.isExportLoading = false
      } else {
        this.isExportLoading = false
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    }, error => {
      this.api_call_loader['listLoader'] = false;
    })
  }

  resetFilters() {
    this.page = 1;
    this.globalPageSize = 30
    this.searchValue = null;
    this._currPartner = null;
    this.currDistributor = null
    this.date = null;
    this.getPickupData()
  }

  handleCancel() {
    this.isModalOpen = false
    this.isCheckPakage = false
    this.isDeletePickUp = false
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

  onTabChange(tab) {
    this.selectedIndex = tab
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.selectedIndex } });
    this.getPickupData()
  }

  changeDeliveryStatus(type, data) {
    this.api_call_loader['btnLoader'] = true
    let params = new FormData();
    params.append('stakeholder_status', (type == 'cancel' ? '16' : ''))

    this._http.updateDeliveryStatus(data?.id, params).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message)
        this.api_call_loader['btnLoader'] = false
        this.getPickupData();

      } else {
        this.message.success(res?.message)
        this.api_call_loader['btnLoader'] = false
      }
    })

  }

}

