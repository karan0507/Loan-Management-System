import { Component, OnInit } from '@angular/core';
import { HttpService } from '../../shared/services/http.service';
import * as moment from 'moment';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-cash-remittance',
  templateUrl: './cash-remittance.component.html',
  styleUrls: ['./cash-remittance.component.css']
})
export class CashRemittanceComponent implements OnInit {
  unsubscribeList = { 'branchId': null }
  searchValue: any;
  page: any;
  globalPageSize: any;
  status: any;
  noOfUniqueLoans: any;
  api_loader = {
    "listLoader": false,
    "buttonLoader": false
  }
  total_count: any;
  tableData: any = []

  dateFilterValues: any;
  distributorFilter: any;
  globalBranchData: any;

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

  constructor(private formBuilder: FormBuilder, private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = 30;

    this.unsubscribeList['branchId'] = this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getCashRemittanceList();
      }
      else if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getCashRemittanceList();
      }
    })
  }

  isExportLoading: boolean = false;
  getCashRemittanceList(tableFilter?, type?) {
    // this.total_count=this.tableData.length;

    let data = new FormData();
    let paramData = {};
    if (this.globalBranchData) {
      data.append('branch', this.globalBranchData);
    }
    if (this.dateFilterValues?.length > 0) {
      this.page = 1;
      data.append('start_date', moment(this.dateFilterValues[0]).format("YYYY-MM-DD"))
      data.append('end_date', moment(this.dateFilterValues[1]).format("YYYY-MM-DD"))
    }
    if (this.searchValue) {
      this.page = 1;
      data.append('keyword', this.searchValue)
    }

    if (this.status) {
      this.page = 1;
      data.append('remittance_status', this.status)
    }
    if (this.distributorFilter) {
      this.page = 1;
      data.append('distributor_firm', this.distributorFilter);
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
    if (type == 'exportCollection') {
      data.append('export_excel', 'True')
      this.isExportLoading = true;
    } else {
      this.api_loader["listLoader"] = true;
    }
    this.http.getCashRemittanceList(data, paramData).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportCollection') {
          this.global.lmsGlobalExportLists('Repayment Data', res?.data)
          this.message.success(res.message);
          this.isExportLoading = false
        } else {
          this.tableData = res?.data;
          this.total_count = res?.total_count
          this.api_loader["listLoader"] = false;
        }
      } else {
        this.api_loader["listLoader"] = false;
      }
    }, (err) => {
      this.api_loader["listLoader"] = false;
      return;
    })
  }

  resetFilters() {
    this.page = 1;
    this.globalPageSize = 30;
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.distributorFilter = null;
    this.getCashRemittanceList();
  }

  //////MODAl-approve///

  loansModal: boolean = false;
  remarksModal: boolean = false;
  // remarks="lorem ipsum dollar emit tret hloren hio lorem "
  loanData = [];
  handleCancel() {

    this.loansModal = false;
    this.remarksModal = false;
  }
  remittanceApproveForm: FormGroup;
  remittanceRejectForm: FormGroup;
  remarksViewForm: FormGroup;


  remarks = "";
  openRemarksModel(rem) {
    this.remarks = rem;
    this.remarksModal = true;
    this.remarksViewForm = this.formBuilder.group({
      remark: [this.remarks, [Validators.required]],
    })
    this.remarksViewForm.setValue({ 'remark': this.remarks });

  }
  openLoansModal(data) {
    this.loansModal = true;
    this.loanData = data;
    this.noOfUniqueLoans = this.loanData.map(item => item.loan_detail?.loan_request?.loan_unique_id)
      .filter((value, index, self) => self.indexOf(value) === index)
    // this.noOfUniqueLoans
  }

  isLoading: boolean = false;


  ngOnDestroy(): void {
    this.unsubscribeList['branchId']?.unsubscribe()
  }
}
