import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { differenceInCalendarDays } from 'date-fns';
import * as FileSaver from 'file-saver';
import * as moment from 'moment';
import { valueFunctionProp } from 'ng-zorro-antd/core/util';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-lenders',
  templateUrl: './lenders.component.html',
  styleUrls: ['./lenders.component.css']
})
export class LendersComponent implements OnInit {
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
  constructor(private globalService: GlobalServicesService, private formBuilder: FormBuilder, private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  // modal
  isUpdateLineModalOpen: boolean = false;
  isUpdateAmountModalOpen: boolean = false;
  isOkLoading: boolean = false;
  switchValue: boolean = false;

  // loader
  api_call_loader = {
    'listLoader': false,
    'button': false,
    'amount': false,
    'line': false
  }

  //  Table attributes
  page: any = 1;
  globalPageSize: any = '30';
  total_count: any
  searchValue: any
  lendersList: any = [];

  //search
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getLendersList();

  }


  isExportLoading: boolean = false;
  getLendersList(tableFilter?, type?) {

    let data = {}

    if (this.searchValue) {
      this.page = 1
      data['keyword'] = this.searchValue;
    }

    if (this.dateFilterValues && (this.dateFilterValues[0])) {
      this.page = 1
      data['from_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD");
      data['to_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD");
    }

    if (this.status) {
      this.page = 1
      data['status_id'] = this.status;
    }

    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (type == 'exportLenders') {
      this.isExportLoading = true
      data['export_excel'] = 'True'
    } else {
      this.api_call_loader['listLoader'] = true;
    }
    this.http.getChildLendersList(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportLenders') {
          FileSaver.saveAs(res.data, 'Lenders.csv');
          this.message.success('Lenders Data exported Successfully');
          this.isExportLoading = false
        } else {
          this.lendersList = res?.data?.results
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

  // reset all filters
  resetFilters() {
    this.page = 1;
    this.globalPageSize = 30
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.getLendersList();
  }


  //Line update
  LineList: any;
  LenderLineId: any;
  total;
  openLineModel(id) {
    this.LenderLineId = id;
    this.isUpdateLineModalOpen = true;
    this.getLineList();
  }

  getLineList() {
    this.api_call_loader['line'] = true;
    this.http.getLenderLine(this.LenderLineId).subscribe((res) => {
      if (res?.success) {
        this.LineList = res?.data?.line;
        let sum = 0;
        for (let i of this.LineList) {
          sum = sum + i.amount;
        }
        this.total = sum;
        this.api_call_loader['line'] = false;
      } else {
        this.api_call_loader['line'] = false;
        this.message.error(res?.message);
      }

    })
  }

  closeLineModal(data) {
    this.isUpdateLineModalOpen = data['modal'];
    this.total = 0;
    this.lenderId = null;
    this.LineList = null;
  }


  amountDetails: any;
  lenderId: any;
  openAmountModal(id) {
    this.lenderId = id;
    this.isUpdateAmountModalOpen = true;
    this.getAmountList()
  }

  getAmountList() {
    this.api_call_loader['amount'] = true;
    this.http.getAmountList(this.lenderId).subscribe(res => {
      if (res?.success) {
        this.amountDetails = res?.data;
        this.api_call_loader['amount'] = false;
      }
      else {
        this.api_call_loader['amount'] = false;
        this.message.error(res?.message);
      }
    })
  }
  closeAmountModal(data) {
    this.isUpdateAmountModalOpen = data['modal'];
  }
  //date filter
  dateFilterValues: any;

  //filter by
  status: any;

}
