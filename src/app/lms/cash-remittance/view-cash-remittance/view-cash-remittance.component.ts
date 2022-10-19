import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';


@Component({
  selector: 'app-view-cash-remittance',
  templateUrl: './view-cash-remittance.component.html',
  styleUrls: ['./view-cash-remittance.component.css']
})
export class ViewCashRemittanceComponent implements OnInit {
   viewCashRemittanceData:any;

  // viewCashRemittanceData = [{
  //   "customer_name": "Rahul",
  //   "loan_id": "123548",
  //   "principle_amount": "50000",
  //   "outstanding_amount": "50000",
  //   "due_date": "Dec 20,2022",
  //   "amount_paid": "50000",
  //   "branch_name": "pune",
  //   "repayment_type": "cash"
  // }]
  id: string;
  constructor(private formBuilder : FormBuilder,private acRoute: ActivatedRoute, private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = 30;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) {
        this.id = res?.id;
      }
    })
    this.getViewCashRemittanceList();
    this.remarkShow=this.formBuilder.group({
      remark: [this.reamarks],
    })
  }
  stakeHolderStatus:any;
  remarkShow : FormGroup;
  searchValue: any;
  dateFilterValues: any;
  status: any;
  total_count = 1;
  page: any;
  globalPageSize: any;

  api_loader = {
    "listLoader": false
  }
  cardLoader:false;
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
   remittanceData:any ;
   reamarks:any="";
  getViewCashRemittanceList() {
    this.api_loader["listLoader"] = true;
    let data = new FormData();
    data.append("remittance_pk", this.id);
    this.http.getViewCashRemittanceList(data).subscribe((res: any) => {
      if (res?.success) {
        this.api_loader["listLoader"] = false;
        this.remittanceData=res?.data;
        if
       ( res?.data?.stakeholder_status?.name=="Approved"){
        this.stakeHolderStatus=true
       } else{
        this.stakeHolderStatus=false;
       }
        this.viewCashRemittanceData=res?.data?.cash_loans;
        this.total_count=res?.data?.cash_loans.length;
        this.reamarks=res?.data?.remarks;
        this.remarkShow.setValue({'remark': this.reamarks})
        
      
      } else {
        this.api_loader["listLoader"] = false;
      }
    }, (err) => {
      this.api_loader["listLoader"] = false;
    })

  }
  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.getViewCashRemittanceList();
  }

}
