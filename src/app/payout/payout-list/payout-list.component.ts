import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { differenceInCalendarDays } from 'date-fns/esm';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import * as moment from 'moment';
import * as FileSaver from 'file-saver';
@Component({
  selector: 'app-payout-list',
  templateUrl: './payout-list.component.html',
  styleUrls: ['./payout-list.component.css']
})
export class PayoutListComponent implements OnInit {

  constructor(private formBuilder: FormBuilder, private http: HttpService, private message: NzMessageService, public global: GlobalServicesService,
    private acRoute: ActivatedRoute, private router: Router) { }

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


  loanList: any = []
  api_call_loader = {
    'listLoader': false,
    'button': false,
    'lmsList': false,
    'transactionList':false
  }
  //  Table attributes
  dateFilterValues: any;
  page: any
  globalPageSize: any;
  total_count: any;
  searchValue: any
  payoutList: any = [];
  distributorFilter: any;
  status: boolean;

  lmsListData: any = []
  lms_total_count: any = []
  lmsPage = 1;
  lmsLimit = '30';

  selectedIndex: any
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.statusChangeForm = this.formBuilder.group({
      transaction_id: [null, [Validators.required]],
      paid_at: [null, [Validators.required]],
    })
    this.acRoute.queryParams.subscribe((res: any) => {
      this.getPayoutList()
    })
  }


  isExportLoading = {'zip':false,'plain':false};
  getPayoutList(tableFilter?, type?, expType?) {
    let data = {}
    if (this.searchValue) {
      this.page = 1;
      data['search_param'] = this.searchValue
    }
    if (this.dateFilterValues) {
      this.page = 1;
      data['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this.distributorFilter) {
      this.page = 1;
      data['distributor_firm'] = this.distributorFilter;
    }
    if (this.status) {
      this.page = 1;
      data['is_paid'] = this.status;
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
    if (type == 'exportPayouts') {
      if(expType == 'zip'){
        data['export_zip'] = 'True'
         this.isExportLoading['zip'] = true
      }else{
        data['export_excel'] = 'True'
         this.isExportLoading['plain'] = true
      }
     
    } else {
      this.api_call_loader['listLoader'] = true
    }
    this.http.getPayoutList(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportPayouts') {
          if(expType == 'zip'){
            FileSaver.saveAs(res.data[0], 'Payouts.csv');
            FileSaver.saveAs(res.data[1], 'Payouts.csv');
          }else{
            FileSaver.saveAs(res.data, 'Payouts.csv');
          }
          
          this.message.success('Payouts Data exported Successfully');
          this.isExportLoading['zip'] = false
          this.isExportLoading['plain'] = false
        } else {
          this.total_count = res?.total_count;
          this.payoutList = res?.data;
          this.api_call_loader['listLoader'] = false;
          this.isExportLoading['zip'] = false
          this.isExportLoading['plain'] = false
        }
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
        this.isExportLoading['zip'] = false
          this.isExportLoading['plain'] = false
      }
    })
  }

  expandSet = new Set<number>();
  onExpandChange(id: number, checked: boolean, item): void {
    this._currArrayId = id;
    if (checked) {
      this.expandSet.add(id);
      this.getTransactionDetails(item?.loan_disbursement?.loan_request_id, id)

    } else {
      this.expandSet.delete(id);
    }
  }

  innerTableLoader: boolean = false;
  getTransactionDetails(loan_id, id) {

    if (!loan_id) { return }
    let data = {}
    data['loan_request_id'] = loan_id
    this.api_call_loader['transactionList'] = true
    this.http.getTransactionDetailPayout(data).subscribe((res: any) => {
      if (res.success) {
        this.payoutList[id]['transactionListDetails'] = res?.data;
        this.api_call_loader['transactionList'] = false
      }else{
       this.api_call_loader['transactionList'] = false
      }
    })

  }

  resetFilters() {
    this.dateFilterValues = null;
    this.status = null
    this.page = 1;
    this.globalPageSize = '30';
    this.searchValue = null;
    this.distributorFilter = null;
    this.expandSet.clear()
    this.getPayoutList();
  }


  // get distributors
  distributors: any[];
  getDistributors() {
    this.http.getDistributorsList().subscribe((res: any) => {
      if (res?.success) {
        this.distributors = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  isModalOpen: boolean = false;
  payoutRegisForm: FormGroup;
  statusChangeForm: FormGroup;
  payoutId: any;
  isStatusModal: boolean = false;
  _currArrayId: any;

  openModal(isStatusModal, id?, item?) {
    this._currTransactionData = item;
    this.isModalOpen = true;
    this.isStatusModal = isStatusModal;
    this.payoutId = id;
    // if (isStatusModal) {
     
    // } else {
    //   this.payoutRegisForm = this.formBuilder.group({
    //     start_date: [null, [Validators.required]],
    //     end_date: [null, [Validators.required]],
    //     loan_detail: [null, [Validators.required]],
    //     remarks: [null],
    //   })
    // }

  }

  onSubmit() {
    this.api_call_loader['button'] = true;
    let formData = new FormData();

    // if (this.isStatusModal) {
    //   formData.append('is_paid', this.statusChangeForm.get('status').value);

    //   this.http.generatePayoutCopy(this.payoutId, formData).subscribe(res => {
    //     if (res?.success) {
    //       this.api_call_loader['button'] = false;
    //       this.message.success(res?.message);
    //       this.getPayoutList();
    //       this.isModalOpen = false;
    //     } else {
    //       this.message.error(res?.message);
    //       this.api_call_loader['button'] = false;
    //     }
    //   }, err => this.api_call_loader['button'] = false);
    // } else {
    //   formData.append('start_date', moment(this.payoutRegisForm.get('start_date').value).format("YYYY-MM-DD"));
    //   formData.append('end_date', moment(this.payoutRegisForm.get('end_date').value).format("YYYY-MM-DD"));
    //   formData.append('loan_detail', this.payoutRegisForm.get('loan_detail').value);
    //   formData.append('remarks', this.payoutRegisForm.get('remarks').value);

    //   this.http.generatePayout(formData).subscribe(res => {
    //     if (res?.success) {
    //       this.api_call_loader['button'] = false;
    //       this.message.success(res?.message);
    //       this.getPayoutList();
    //       this.isModalOpen = false;
    //     } else {
    //       this.message.error(res?.message);
    //       this.api_call_loader['button'] = false;
    //     }
    //   }, err => this.api_call_loader['button'] = false);
    // }
  }

  _currTransactionData: any;
  handleSumbit() {
    this.api_call_loader['button'] = true;
    let formData = new FormData();
    formData.append('payout', this.payoutId);
    formData.append('transaction_id', this.statusChangeForm.get('transaction_id').value);
    formData.append('paid_at', moment(this.statusChangeForm.get('paid_at').value).format("YYYY-MM-DD HH:mm:ss"));
    this.http.changePayoutStatus(formData).subscribe((res: any) => {
      if (res.success) {
        this.message.success(res.message);
        this.api_call_loader['button'] = false;
        this.getTransactionDetails(this._currTransactionData?.loan_disbursement?.loan_request_id, this._currArrayId)
        this._currArrayId = null;
        this._currTransactionData = null;
        this.isModalOpen = false;
        this.isStatusModal = false
      } else {
        this.message.error(res.message);
        this.api_call_loader['button'] = false;
      }
    })
  }

  // getLoansList() {
  //   let data = {}
  //   this.http.getLMSLoansList(data).subscribe((res: any) => {
  //     if (res?.success) {
  //       this.loanList = res?.data?.results
  //     }
  //   })
  // }

  saveInvoice(data){
    FileSaver.saveAs(data,'Files')
  }
}
