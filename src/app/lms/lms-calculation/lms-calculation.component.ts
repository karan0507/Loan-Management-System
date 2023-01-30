import { Component, OnInit } from '@angular/core';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import * as moment from 'moment';

@Component({
  selector: 'app-lms-calculation',
  templateUrl: './lms-calculation.component.html',
  styleUrls: ['./lms-calculation.component.css']
})
export class LmsCalculationComponent implements OnInit {
  dateFilterValues: any;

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

  tableData: any = []
  total_count: any
  distributorList: any = []
  customerList: any = [];
  loanList: any = [];
  currDistributor: any;
  currCustomer: any;
  currLoan: any
  api_loader = {
    'listLoader': false
  }
  searchValue; any;
  page: any;
  globalPageSize: any;

  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  status: string = 'pending';
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = 30;
    this.lmsCalculationList();
  }

  isExportLoading: boolean = false;
  lmsCalculationList(tableFilter?, type?) {

    let data = new FormData();

    if (this.dateFilterValues?.length > 0) {
      data.append('from_date', moment(this.dateFilterValues[0]).format("YYYY-MM-DD"))
      data.append('to_date', moment(this.dateFilterValues[1]).format("YYYY-MM-DD"))
      this.page = 1;
      // data.append('page', this.page)
    }
    if (this.searchValue) {
      this.page = 1;
      // data.append('page', this.page)
      data.append('keyword', this.searchValue)
    }

    if (this.currCustomer) {
      this.page = 1;
      // data.append('page', this.page)
      data.append('customer_user', this.currCustomer)
    }
    if (this.currDistributor) {
      this.page = 1;
      // data.append('page', this.page)
      data.append('distributor_firm', this.currDistributor)
    }
    if (this.currLoan) {
      this.page = 1;
      // data.append('page', this.page)
      data.append('loan', this.currLoan)
    }

    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;

      data.append('page', this.page)
      data.append('limit', this.globalPageSize)
    }
    else {
      data.append('page', this.page)
      data.append('limit', this.globalPageSize)
    }
    if (type == 'exportCalculations') {
      data.append('export_excel', 'True')
      this.isExportLoading = true
    } else {
      this.api_loader['listLoader'] = true;
    }
    this.http.getlmsCalculationList(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportCalculations') {
          this.global.lmsGlobalExportLists('Calculations Data', res?.data)
          this.message.success(res.message);
          this.isExportLoading = false
        } else {
          this.tableData = res?.data;
          this.total_count = res?.total_count;
          this.api_loader['listLoader'] = false
        }
      } else {
        this.api_loader['listLoader'] = false;
      }
    }, (err: any) => {

      this.api_loader['listLoader'] = false;
      return;
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.currCustomer = null;
    this.currDistributor = null;
    this.currLoan = null;
    this.lmsCalculationList();
  }





}
