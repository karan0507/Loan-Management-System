import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import * as moment from 'moment';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { differenceInCalendarDays } from 'date-fns/esm';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-distributors',
  templateUrl: './distributors.component.html',
  styleUrls: ['./distributors.component.css']
})
export class DistributorsComponent implements OnInit {
  //  Date Filters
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

  //  Modal Actions
  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  // Modal 
  isModalOpen: boolean = false;
  isAuthorizeUser: boolean = false
  isDeleteDistibutor: boolean = false;
  isCountModal: boolean = false;
  _currCountData: any = []
  page2: any
  globalPageSize2: any
  totalCount2: any
  title: any
  //  Table attributes
  page: any
  globalPageSize: any;
  total_count: any
  searchValue: any
  distributorsList: any = []
  globalBranchData: any;
  status: any;
  globalDateRangeFilterData: any = '';
  switchValue: boolean = false;
  currentDistributorsDetail: any
  unsubscribeList = { 'branchId': null }

  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.unsubscribeList['branchId'] = this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getDistributorsList();
      }
      if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getDistributorsList();
      }
    })
  }

  handleCancel() {
    this.isAuthorizeUser = false
    this.isDeleteDistibutor = false
    this.isCountModal = false;
    this._currCountData = null;
    this.isModalOpen = false
  }

  isExportLoading: boolean = false;
  getDistributorsList(tableFilter?, type?) {

    let data = {}
    if (this.globalBranchData) {
      data['filter_by_branch'] = this.globalBranchData
    }
    if (this.searchValue) {
      this.page = 1;
      // data['page'] = this.page
      data['keyword'] = this.searchValue
    }
    if (this.globalDateRangeFilterData?.length > 0) {
      this.page = 1;
      data['start_date'] = moment(this.globalDateRangeFilterData[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.globalDateRangeFilterData[1]).format("YYYY-MM-DD")
    }
    if (this.status) {
      this.page = 1;
      data['status_id'] = this.status
    }
    if (type == 'exportDistributor') {
      data['export_excel'] = true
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
    if (type == 'exportJeweler') {
      data['export_excel'] = 'True'
      this.isExportLoading = true
    } else {
      this.api_call_loader['listLoader'] = true
    }

    let url;
    if (type == 'exportJeweler') {
      url = this.http.getExportDistributorList(data)
    } else {
      url = this.http.getDistributorsList(data)
    }

    url.subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportJeweler') {
          // FileSaver.saveAs(res.data, 'Jweller.csv')
          this.global.exportMasterSectionModuleImg(res.data, 'Jeweler', 'Jeweler');
          const data: Blob = new Blob([res.data], {
            type: "text/csv;charset=utf-8"
          });
          // you may improve this code to customize the name 
          // of the export based on date or some other factors
          FileSaver.saveAs(data, "products.csv");


          this.message.success('Jeweler Data exported Successfully');

        } else {
          this.distributorsList = res?.data?.results
          this.total_count = res?.data?.total_count
          this.api_call_loader['listLoader'] = false
        }
        this.isExportLoading = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
        this.isExportLoading = false
      }
    })
  }

  actionMethods(data, type?) {
    if (type == 'delete') {
      this.api_call_loader['button'] = true
      this.http.deleteDistributor(data?.id).subscribe((res: any) => {
        if (res?.success) {
          this.message.success(res?.message);
          this.api_call_loader['button'] = false
          this.isModalOpen = false
          this.currentDistributorsDetail = null
          this.getDistributorsList()
        } else {
          this.message.error(res?.message)
          this.api_call_loader['button'] = false
          this.isModalOpen = false
        }
      })

    } else if (type == 'ac_dc') {
      this.api_call_loader['button'] = true;
      this.http.activeInActiveDistributor(this.currentDistributorsDetail?.id).subscribe((res: any) => {
        if (res?.success) {
          this.message.success(res?.message);
          this.isModalOpen = false;
          this.currentDistributorsDetail = null
          this.getDistributorsList();
        }
      })
    }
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

  resetFilters() {
    this.searchValue = null;
    this.globalDateRangeFilterData = null;
    this.status = null
    this.page = 1;
    this.getDistributorsList()
  }

  ngOnDestroy(): void {
    this.unsubscribeList['branchId']?.unsubscribe()
  }
}
