import { NzModalService } from 'ng-zorro-antd/modal';
import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import * as moment from 'moment';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { threadId } from 'worker_threads';
import { Router, ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-disbursement',
  templateUrl: './disbursement.component.html',
  styleUrls: ['./disbursement.component.css']
})
export class DisbursementComponent implements OnInit {
  dateFilterValues: any;
  selectedIndex = 0;
  searchValue: any;
  currLoanID: any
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
  @ViewChild('showMessages') input;
  messages: any = []
  total_count: any;
  status: string = '0';
  page: any;
  globalPageSize: any = '30';
  disbursmentList: any = [];
  globalBranchData: any;
  distributorFilter: any;
  customerFilter: any;
  constructor(private acRoute: ActivatedRoute, private formBuilder: FormBuilder, private http: HttpService, private message: NzMessageService,
    public modal: NzModalService, public global: GlobalServicesService, private router: Router, private element: ElementRef) { }
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.acRoute.queryParams.subscribe((params: any) => {
      if (params['tabSection']) {
        this.status = params['tabSection'];
      } else {
        this.status = '0';
      }
    })
    this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getDisbursment();
      }
      else if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getDisbursment();
      }
    })
  }

  isExportLoading: boolean = false
  getDisbursment(tableFilter?, type?) {

    let data = new FormData();
    let param = {}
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


    if (this.status != '0') {
      this.page = 1;
      data.append('disbursement_status', this.status)
    }
    if (this.distributorFilter) {
      this.page = 1;
      data.append('distributor_firm', this.distributorFilter);
    }
    if (this.customerFilter) {
      this.page = 1;
      data.append('customer_user', this.customerFilter);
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
    if (type == 'exportDisbursement') {
      this.isExportLoading = true
      data.append('export_excel', "True");
    } else {
      this.api_loader['listLoader'] = true;
    }
    this.http.getDisbursementList(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportDisbursement') {
          this.global.lmsGlobalExportLists('Disbursement Data', res?.data)
          this.message.success('Disbursement Data exported Successfully');
          this.isExportLoading = false
        } else {
          this.disbursmentList = res?.data;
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
    this.customerFilter = null;
    this.distributorFilter = null;
    this.getDisbursment();
  }

  isModalOpen: boolean = false;
  loanApporvalForm: FormGroup;
  eligibleLoanAmount: number;
  requestedLoanAmount: number;
  pk: any;
  isRejectModal: boolean = false;

  openModal(eligibleLoanAmount, requestedLoanAmount, id, isReject) {
    this.requestedLoanAmount = requestedLoanAmount;
    this.eligibleLoanAmount = eligibleLoanAmount;
    this.pk = id;
    this.isModalOpen = true;
    this.isRejectModal = isReject;
    this.loanApporvalForm = this.formBuilder.group({
      amount: [0, [Validators.required, Validators.pattern("^[0-9.]*$"), Validators.max(this.eligibleLoanAmount)]],
      remark: ['', [Validators.required]],
    })

    this.isRejectModal ? this.loanApporvalForm.get('amount').clearValidators() : '';
  }

  isModalVisible: boolean = false;
  onSubmit(forced) {
    this.api_loader['button'] = true;
    let formData = new FormData();
    formData.append('remark', this.loanApporvalForm.get('remark').value);
    formData.append('loan_action', this.isRejectModal ? 'Rejected' : 'Approved');
    formData.append('approved_loan_amount', this.loanApporvalForm.get('amount').value);
    formData.append('is_validate_only', forced ? 'NO' : 'YES')

    this.http.approveLoanRequest(this.currLoanID, formData).subscribe(res => {
      if (res?.success) {
        this.api_loader['button'] = false;
        this.message.success(res?.message);
        this.getDisbursment();
        this.isModalOpen = false;
      } else {
        if (typeof (res.message) == 'string') {
          this.messages.push(res?.message)
          this.api_loader['button'] = false;
        } else {
          this.messages = res?.message;
          this.api_loader['button'] = false;
        }
        if (!(res?.data?.can_bypass)) {
          this.message.error(res?.message)
          return
        }
        this.modal.confirm({
          nzTitle: 'Are you sure ',  /*+ this.party_name + '?'*/
          nzContent: '<label style="color: red;">' + this.messages.map(item => item + ' <br/>').join('') + '</label>'
          ,
          // message.map(item => {return item.value}),
          nzOkText: 'Proceed',
          nzOkType: 'primary',
          nzOkDanger: true,
          nzOnOk: () => this.onSubmit('NO'),
          nzCancelText: 'No',
          nzOnCancel: () => this.messages = [] && console.log('Cancel')
        });


      }
    }, err => this.api_loader['button'] = false);
  }
  onTabChange(tabNo) {
    this.status = tabNo;
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.status } });
    this.getDisbursment();
  }

  ngOnDestroy() {

  }
}
