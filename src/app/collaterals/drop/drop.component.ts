import { GlobalServicesService } from './../../shared/services/global-services.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import { Data, Router, ActivatedRoute } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-drop',
  templateUrl: './drop.component.html',
  styleUrls: ['./drop.component.css']
})
export class DropComponent implements OnInit {
  // Card Variables:
  api_call_loader = {
    'listLoader': false,
    'accordian': false,
    'btnLoader': false
  }
  tabSets: any = []
  selectedIndex: any;
  currDeliveryAgent: any;
  isModalOpen: boolean = false
  isCheckPakage: boolean = false
  isDeletePickUp: boolean = false
  searchValue: any
  pickupPartner: any = [{ id: '101', name: 'Ruchit Shah' },
  { id: '102', name: 'Sanjit Pawar' },
  { id: '103', name: 'Rohan Singh' }]
  _currPartner: any;
  filterByStatus: any
  stageStatusList: any = []
  checkPageDataList: any = []
  dropDataSet: any = []
  deliveryAgentList: any = []
  date: any
  currentCustomerData: any;
  currDistributor: any;
  distributorList: any = [];
  isLoading: boolean = false;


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
  isCalendarView: boolean = false;
  unsubscribeList = { 'branchId': null };
  globalBranchData: any;
  constructor(private router: Router, private acRoute: ActivatedRoute, private http: HttpService, private message: NzMessageService,
    public global: GlobalServicesService) { }

  handleCancel() {
    this.isModalOpen = false
    this.isCheckPakage = false
    this.isDeletePickUp = false
  }

  ngOnInit(): void {
    this.getTabSets();

    this.acRoute.queryParams.subscribe((res: any) => {
      if (res['tabSection']) {
        this.selectedIndex = Number(res['tabSection'])
      } else {
        this.selectedIndex = 0
      }
    })

    this.unsubscribeList['branchId'] = this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getDropData()
      }
      if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getDropData()

      }
    })
  }

  getTabSets() {
    let data = { status: 'for_delivery' }
    this.http.getStatusForActions(data).subscribe((res: any) => {
      this.tabSets = res?.data;
    })
  }

  isExportLoading: boolean = false;
  getDropData(tableFilter?, type?) {

    let data = {}
    if (this.globalBranchData) {
      data['filter_by_branch'] = this.globalBranchData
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
    data['delivery_type'] = "DROP"
    if (this._currPartner) {
      this.page = 1;
      data['delivery_agent'] = this._currPartner
    }
    if (this.currDistributor) {
      this.page = 1;
      data['distributor_firm'] = this.currDistributor
    }
    if (this.selectedIndex) {
      this.page = 1;
      data['stakeholder_status'] = JSON.stringify(Array.from([this.selectedIndex]));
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
    if (type == 'exportDrop') {
      this.isExportLoading = true
      data['export_excel'] = 'True'
    } else {
      this.api_call_loader['listLoader'] = true
    }
    this.http.getDeliveryListPickDrop(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportDrop') {
          FileSaver.saveAs(res.data, 'Drop.csv');
          this.message.success('Drop Data exported Successfully');
        } else {
          this.dropDataSet = res?.data
          this.total_count = res?.total_count
          this.api_call_loader['listLoader'] = false
        }
        this.isExportLoading = false;
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false;
        this.isExportLoading = false;
      }
    })
  }

  resetFilters() {
    this.page = 1;
    this.globalPageSize = 30
    this.searchValue = null;
    this.date = null;
    this.currDeliveryAgent = null;
    this.getDropData();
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
    this.getDropData();
  }

  getDistributors() {
    let data = {}
    data['page'] = 1;
    data['limit'] = 30
    this.isLoading = true;
    this.http.getDistributorsList(data).subscribe((res: any) => {
      if (res?.success) {
        this.isLoading = false;
        this.distributorList = res?.data?.results
      } else {
        this.isLoading = false;
        this.message.error(res?.message)
      }
    })
  }

  changeDeliveryStatus(type, data) {
    this.api_call_loader['btnLoader'] = true
    let params = new FormData();
    params.append('stakeholder_status', (type == 'cancel' ? '16' : ''))

    this.http.updateDeliveryStatus(data?.id, params).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message)
        this.api_call_loader['btnLoader'] = false
        this.getDropData();

      } else {
        this.message.success(res?.message)
        this.api_call_loader['btnLoader'] = false
      }
    })

  }

}

