import { ActivatedRoute } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';

@Component({
  selector: 'app-common-view',
  templateUrl: './common-view.component.html',
  styleUrls: ['./common-view.component.css']
})
export class CommonViewComponent implements OnInit {
  cardLoader: boolean = false;
  transactionDetails: any = [
    { title: 'Loan ID :', value: 'L-00001' },
    { title: 'Customer Name :', value: 'Rohan Thakur' },
    { title: 'Customer ID :', value: 'L-00001' },
    { title: 'Customer Mobile No. :', value: '9876543210' },
    { title: 'Jeweller Partner :', value: 'Tanishq' },
    { title: 'Jeweller Partner ID :', value: 'D-00001' },
    { title: 'Loan Amount :', value: '₹ 4330920' },
    { title: 'Outstanding Amount :', value: '₹ 4330920' },
    { title: 'Txn Name :', value: '₹ 4330920' },
    { title: 'Txn ID :', value: '₹ 4330920' },
    { title: 'Txn Status :', value: '₹ 4330920' },
    { title: 'Txn Entry Type :', value: '₹ 4330920' },
    { title: 'Txn Type :', value: '₹ 4330920' },
    { title: 'Payment Mode :', value: '₹ 4330920' },
    { title: 'Transaction Date :', value: '₹ 4330920' },
    { title: 'Amount:', value: '₹ 4330920' },
    { title: 'Remarks :', value: '₹ 4330920' },
    { title: 'UTR Number :', value: 'Rohan' },
    { title: 'UPI Id :', value: 'Rohan' },
    { title: 'status :', value: 'Customer' },
    { title: 'Approved by :', value: 'Rohan' },
    { title: 'Approved At :', value: 'Nov 20, 2022, 10.38.28 AM' },
  ]

  currId: any;

  constructor(private http: HttpService, private message: NzMessageService, private acroute: ActivatedRoute) { }

  ngOnInit(): void {
    this.acroute.queryParams.subscribe((params: any) => {
      if (params['id']) {
        this.currId = params['id']
        this.getTransactionDetail()
      } else {
        this.message.error("Transaction Details not found")
      }
    })
  }

  getTransactionDetail() {
    this.cardLoader = true
    let formData = new FormData();
    formData.append('pk', this.currId)
    this.http.getTransactionDetails(formData).subscribe((res: any) => {
      if (res?.success) {
        
        // this.transactionDetails = res?.data;
        this.transactionDetails[0].value = res?.data?.loan_detail?.loan_request?.loan_unique_id ? res?.data?.loan_detail?.loan_request?.loan_unique_id : '-';
        this.transactionDetails[1].value =  res?.data?.loan_detail?.loan_request?.customer?.first_name ? res?.data?.loan_detail?.loan_request?.customer?.first_name : '-'
        this.transactionDetails[2].value = res?.data?.loan_detail?.loan_request?.customer?.customer_code ? res?.data?.loan_detail?.loan_request?.customer?.customer_code : '-';
        this.transactionDetails[3].value = res?.data?.loan_detail?.loan_request?.customer?.mobile_number ? res?.data?.loan_detail?.loan_request?.customer?.mobile_number : '-';
        this.transactionDetails[4].value = res?.data?.loan_detail?.loan_request?.distributor_firm?.firm_name ? res?.data?.loan_detail?.loan_request?.distributor_firm?.firm_name : '-';
        this.transactionDetails[5].value = res?.data?.loan_detail?.loan_request?.distributor_firm?.firm_code ? res?.data?.loan_detail?.loan_request?.distributor_firm?.firm_code : '-';
        this.transactionDetails[6].value = '₹ '+res?.data?.loan_detail?.loan_amount? res?.data?.loan_detail?.loan_amount : '0';
        this.transactionDetails[7].value = '₹ '+res?.data?.loan_detail?.outstanding_amount? res?.data?.loan_detail?.outstanding_amount : '0';
        this.transactionDetails[8].value = res?.data?.txn_name? res?.data?.txn_name : '-';
        this.transactionDetails[9].value = res?.data?.txn_unique_id? res?.data?.txn_unique_id : '-';
        this.transactionDetails[10].value = res?.data?.txn_status? res?.data?.txn_status : '-';
        this.transactionDetails[11].value = res?.data?.txn_entry_type? res?.data?.txn_entry_type : '-';
        this.transactionDetails[12].value = res?.data?.txn_type? res?.data?.txn_type : '-';
        this.transactionDetails[13].value = res?.data?.mode_of_payment? res?.data?.mode_of_payment : '-';
        this.transactionDetails[14].value = res?.data?.transaction_date? moment(res?.data?.transaction_date).format("YYYY-MM-DD") : '-';
        this.transactionDetails[15].value = res?.data?.amount? res?.data?.amount : '-';
        this.transactionDetails[16].value = res?.data?.remarks? res?.data?.remarks : '-';
        this.transactionDetails[17].value = res?.data?.utr_number? res?.data?.utr_number : '-';
        this.transactionDetails[18].value = res?.data?.primary_upi? res?.data?.primary_upi : '-';
        this.transactionDetails[19].value = res?.data?.status? res?.data?.status : '-';
        this.transactionDetails[20].value = res?.data?.approved_by_name? res?.data?.approved_by_name : '-';
        this.transactionDetails[20].value = res?.data?.created_at? moment(res?.data?.created_at).format("YYYY-MM-DD") : '-';
        // this.transactionDetails[13].value = (moment()res?.data?.created_at | date:'medium')
        // this.transactionDetails[7]['value'] =
        // this.transactionDetails[8]['value'] =
    //     this.transactionDetails[9]['value'] =
        this.cardLoader = false
      } else {
        this.cardLoader = false
      }

    }, error => {
      this.cardLoader = false
    })
  }
}
