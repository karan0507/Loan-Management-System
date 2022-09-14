import { Component, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';

@Component({
  selector: 'app-repayments',
  templateUrl: './repayments.component.html',
  styleUrls: ['./repayments.component.css']
})
export class RepaymentsComponent implements OnInit {

  isModalOpen: boolean = false;
  isDeleteRepayment: boolean = false;
  isAddRepayment: boolean = false;
  page: any = 1
  globalPageSize: any = 30;
  total_count: any = 3
  searchValue: any
  tableData = [
    {
      "loan_id": "L-00001",
      "firmname": "Tanishq",
      "cust_name": "Romin Bhoman",
      "principalamount": "200000",
      "outstanding_amount": "12000",
      "due_date": "Dec 20, 2022 ",
      "amount_paid": "25000",
      "branch_name": "Wadi",
      "pay_status": "Approved"
    },
    {
      "loan_id": "L-00002",
      "firmname": "Tanishq",
      "cust_name": "Rohit Shah",
      "principalamount": "200000",
      "outstanding_amount": "12000",
      "due_date": "Dec 20, 2022 ",
      "amount_paid": "25000",
      "branch_name": "Wadi",
      "pay_status": "Approved"
    },
    {
      "loan_id": "L-00003",
      "firmname": "Tanishq",
      "cust_name": "Ruchit Mehta",
      "principalamount": "200000",
      "outstanding_amount": "12000",
      "due_date": "Dec 20, 2022 ",
      "amount_paid": "25000",
      "branch_name": "Wadi",
      "pay_status": "Approved"
    },
  ]
  constructor(public global: GlobalServicesService) { }

  ngOnInit(): void {
  }

  handleCancel() {
    this.isModalOpen = false
    this.isDeleteRepayment = false;
    this.isAddRepayment = false;
  }

}
