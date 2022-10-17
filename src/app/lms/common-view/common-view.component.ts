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
    { title: 'Distributor :', value: 'Tanishq' },
    { title: 'Distributor ID :', value: 'D-00001' },
    { title: 'Eligible Amount Value :', value: '₹ 4330920' },
    { title: 'Requested Amount Value :', value: '₹ 4330920' },
    { title: 'Approved Amount Value :', value: '₹ 4330920' },
    { title: 'Fees :', value: '₹ 4330920' },
    { title: 'Disbursed Amount :', value: '₹ 4330920' },
    { title: 'Disbursed At :', value: 'Customer' },
    { title: 'Added by :', value: 'Rohan' },
    { title: 'Approved At :', value: 'Nov 20, 2022, 10.38.28 AM' },
  ]

  payeeDetails: any = [
    { title: 'Payee Name :', value: 'Disbursment' },
    { title: 'Payee A/C Holder Name :', value: 'Disbursment' },
    { title: 'Payee A/C No. :', value: '9876543210' },
    { title: 'Payee Bank IFSC :', value: 'Disbursment' },
    { title: 'Payee UPI ID :', value: 'Disbursment' },
    { title: 'Payee Mobile No. :', value: '9876543210' },
    { title: 'Payer UPI ID :', value: 'rohanthakur@icici' },
    { title: 'Bank Name :', value: 'Disbursment' },
    { title: 'Bank A/C No. :', value: 'Disbursment' },
    { title: 'Transaction Unique ID :', value: 'Disbursment' },
    { title: 'Transaction Amount :', value: 'Disbursment' },
    { title: 'Bank A/C No. :', value: 'Disbursment' },
    , ,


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
        this.transactionDetails[12].value = res?.data?.approved_by_name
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
