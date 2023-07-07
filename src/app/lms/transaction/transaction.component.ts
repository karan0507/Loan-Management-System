import { Component, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
// import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import * as moment from 'moment';
import { ActivatedRoute, Router } from '@angular/router';
import * as FileSaver from 'file-saver';



@Component({
  selector: 'app-transaction',
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.css']
})
export class TransactionComponent implements OnInit {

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
  total_count: any;
  api_loader = {
    'listLoader': false
  }
  searchValue: any;
  status: any;

  page: any;
  globalPageSize: any;
  currPayStatus: any = null;
  constructor(public global: GlobalServicesService, private http: HttpService, private ac_route: ActivatedRoute, private router: Router) { }
  //modal
  isModalOpen: boolean = false;
  isDeleteTransaction: boolean = false;
  isApproveTransaction: boolean = false;
  dateFilterValues: any;
  selectedIndex: number;
  currTransactionType: any = null;
  tableRadio: string = 'all';

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = 30;
    this.ac_route.queryParams.subscribe((params: any) => {
      if (params['tabSection']) {
        this.selectedIndex = Number(params['tabSection'])

      } else {
        this.selectedIndex = 0
      }
    });
    this.getTransactionList();
  }

  isZipBtnLoading : boolean =false
  getTransactionList(tableFilter?, isExport?) {
    
    var data = {}
    var form = new FormData();
    if (this.dateFilterValues?.length > 0) {
      this.page = 1;
      form.append('start_date', moment(this.dateFilterValues[0]).format("YYYY-MM-DD"))
      form.append('end_date', moment(this.dateFilterValues[1]).format("YYYY-MM-DD"))
    }
    if (this.searchValue) {
      this.page = 1;
      form.append('keyword', this.searchValue)
    }


    if (this.currTransactionType) {
      this.page = 1;
      form.append('txn_type', this.currTransactionType)
    }
    // data['txn_type' "Disbursement")
    if (this.selectedIndex) {
      this.page = 1;
      form.append('txn_entry_type', (this.selectedIndex == 1 || this.selectedIndex == 3) ? "CREDIT" : "DEBIT");
      // data['txn_entry_type'this.selectedIndex == 1 ? "CREDIT" : "DEBIT")
    }
    if (this.currPayStatus) {
      this.page = 1;
      form.append('payment_status', this.currPayStatus)
    } else if (this.selectedIndex >= 3) {
      this.page = 1;
      form.append('payment_status', "IN PROGRESS")
    }

    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;

      form.append('page', this.page)
      form.append('limit', this.globalPageSize)
    }
    else {
      form.append('page', this.page)
      form.append('limit', this.globalPageSize)
    }

    if(isExport){
      this.isZipBtnLoading = true;
      form.append('export_zip','True')
    }else{
      this.api_loader['listLoader'] = true;
    }
    
    this.http.getTransactionList(form).subscribe((res: any) => {
      if (res?.success) {
        if(isExport){
          let date = moment(new Date()).format("YYYY-MM-DD")
          FileSaver.saveAs(res.data, 'Transaction' + date + '.csv');
          this.isZipBtnLoading = false;
        }else{
          this.tableData = res?.data
        this.total_count = res?.total_count;
        this.api_loader['listLoader'] = false;
        }
      } else {
        this.isZipBtnLoading = false;
        this.api_loader['listLoader'] = false;
      }
    }, (err) => {
      this.api_loader['listLoader'] = false;
      this.isZipBtnLoading = false;
      return;
    })
  }

  handleCancel() {
    this.isModalOpen = false
    this.isDeleteTransaction = false;
    this.isApproveTransaction = false;
  }

  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.currTransactionType = null
    this.currPayStatus = null;
    this.getTransactionList();
  }

  viewDistTabs = [
    { id: 1, name: 'All' },
    { id: 2, name: 'Credit' },
    { id: 3, name: 'Debit' },
    { id: 4, name: 'credit-in progress' },
    { id: 5, name: 'Debit-in progress' }
  ];

  onTabChange(tab) {
    this.selectedIndex = tab;
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.selectedIndex } });
    this.getTransactionList()
  }

  exportTransactionList() {
    let params = {}
    if (this.searchValue) {
      params['keyword'] = this.searchValue
    }
    if (this.dateFilterValues?.length > 0) {
      params['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      params['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this.currPayStatus) {
      params['txn_status'] = this.currPayStatus
    }
    if (this.currTransactionType) {
      params['txn_type'] = this.currTransactionType
    }
    this.http.exportCommonLMSData(params).subscribe((res: any) => {
      if (res) {
        // this.global.lmsGlobalExportLists('transaction', res.data)
        console.log(res);
        FileSaver.saveAs(res.data)
      }
    })

  }

  public show(blob, file_name?) {
    window.open(blob)
  }
}
