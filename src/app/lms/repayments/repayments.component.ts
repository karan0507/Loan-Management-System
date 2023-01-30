import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import * as moment from 'moment';

@Component({
  selector: 'app-repayments',
  templateUrl: './repayments.component.html',
  styleUrls: ['./repayments.component.css']
})
export class RepaymentsComponent implements OnInit {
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

  api_loader = {
    'listLoader': false
  }
  isModalOpen: boolean = false;
  isDeleteRepayment: boolean = false;
  isAddRepayment: boolean = false;
  page: any = 1
  globalPageSize: any = 30;
  total_count: any = 3
  searchValue: any
  dateFilterValues: any;
  status: any;
  tableData: any = [];
  currPayStatus: any;
  constructor(public global: GlobalServicesService, private http: HttpService, private message: NzMessageService) { }

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = 30;
    this.getRepaymentsList();
  }

  isExportLoading: boolean = false;
  getRepaymentsList(tableFilter?, type?) {

    var formData = new FormData();
    let data = {};
    if (this.dateFilterValues?.length > 0) {
      this.page = 1;
      formData.append('start_date', moment(this.dateFilterValues[0]).format("YYYY-MM-DD"))
      formData.append('end_date', moment(this.dateFilterValues[1]).format("YYYY-MM-DD"))
    }
    if (this.searchValue) {
      this.page = 1;
      formData.append('keyword', this.searchValue)
    }

    if (this.currPayStatus) {
      this.page = 1;
      formData.append('payment_status', this.currPayStatus)
    }
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;

      formData.append('page', this.page)
      formData.append('limit', this.globalPageSize)
    }
    else {
      formData.append('page', this.page)
      formData.append('limit', this.globalPageSize)
    }
    if (type == 'exportRepayment') {
      this.isExportLoading = true
      formData.append('export_excel','True')
    } else {
      this.api_loader['listLoader'] = true;
    }
    formData.append('txn_type', "Repayment")
    this.http.getTransactionList(formData).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportRepayment') {
          this.global.lmsGlobalExportLists('Repayment Data', res?.data)
          this.message.success('Repayment Data exported Successfully');
          this.isExportLoading = false
        } else {
          this.tableData = res?.data;
          this.total_count = res?.total_count;
          this.api_loader['listLoader'] = false;
        }
      } else {
        this.api_loader['listLoader'] = false;
        this.isExportLoading = false
      }
    }, (err) => {
      this.api_loader['listLoader'] = false;
      return;
    })
  }

  resetFilters() {
    this.page = 1;
    this.globalPageSize = 30
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.currPayStatus = null;
    this.getRepaymentsList();
  }

  // handleCancel() {
  //   this.isModalOpen = false
  //   this.isDeleteRepayment = false;
  //   this.isAddRepayment = false;
  // }
  // resetFilters() {
  //   this.searchValue = null;
  //   this.dateFilterValues = null;
  //   this.status = null;
  //   this.getRepaymentsList();
  // }

}
