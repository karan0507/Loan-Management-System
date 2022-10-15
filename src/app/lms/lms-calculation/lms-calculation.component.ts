import { Component, OnInit } from '@angular/core';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import * as moment from 'moment';

@Component({
  selector: 'app-lms-calculation',
  templateUrl: './lms-calculation.component.html',
  styleUrls: ['./lms-calculation.component.css']
})
export class LmsCalculationComponent implements OnInit {
  dateFilterValues : any;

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

tableData=[{
  "loan_id" : "L-00001",
  "name" : "Rahul",
  "mobile" : "9834568989",
   "email_id" : "rahul@gmail.com",
   "compounding":"1,10,000",
   "principle_amount":"2,30,000",
   "interest":"12",
   "outstanding_amount":"1,10,000",
   "payout":"5000",
   "rate":"12",
   "payout_amount":"1,30,000",
   "interest_amount":"1,30,000",
   "cumulative_amount":"1,30,000",
   "Repayment_amount":"1,30,000",
   "days":"30",
   "status":"approved",
   "date":"May 15,2022",
   "convenience_fee":"100",
   "bank_transfer_fee":"100",
   "processing_fee":"100",
   "collateral_handeling_charges":"100",
   "valuation_fee":"100",
   "late_fee":"100",


},{
  "loan_id" : "L-00001",
  "name" : "Rahul",
  "mobile" : "9834568989",
   "email_id" : "rahul@gmail.com",
   "compounding":"1,10,000",
   "principle_amount":"2,30,000",
   "interest":"12",
   "outstanding_amount":"1,10,000",
   "payout":"5000",
   "rate":"12",
   "payout_amount":"1,30,000",
   "interest_amount":"1,30,000",
   "cumulative_amount":"1,30,000",
   "Repayment_amount":"1,30,000",
   "days":"30",
   "status":"approved",
   "date":"May 15,2022",
   "convenience_fee":"100",
   "bank_transfer_fee":"100",
   "processing_fee":"100",
   "collateral_handeling_charges":"100",
   "valuation_fee":"100",
   "late_fee":"100",
},
{
  "loan_id" : "L-00001",
  "name" : "Rahul",
  "mobile" : "9834568989",
   "email_id" : "rahul@gmail.com",
   "compounding":"1,10,000",
   "principle_amount":"2,30,000",
   "interest":"12",
   "outstanding_amount":"1,10,000",
   "payout":"5000",
   "rate":"12",
   "payout_amount":"1,30,000",
   "interest_amount":"1,30,000",
   "cumulative_amount":"1,30,000",
   "Repayment_amount":"1,30,000",
   "days":"30",
   "status":"approved",
   "date":"May 15,2022",
   "convenience_fee":"100",
   "bank_transfer_fee":"100",
   "processing_fee":"100",
   "collateral_handeling_charges":"100",
   "valuation_fee":"100",
   "late_fee":"100",
}
]
total_count = this.tableData.length;

api_loader={
  'listLoader':false
}
searchValue;any;
page:any;
globalPageSize: any ;

constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  status:string='pending';
  ngOnInit(): void {
    this.page=1;
    this.globalPageSize=30;
    this.lmsCalculationList();
  }

  lmsCalculationList(tableFilter?){
    this.api_loader['listLoader'] = true;
    let data={};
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
    if (this.dateFilterValues?.length > 0) {
      data['from_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['to_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this.searchValue) {
      this.page = 1;
      data['page'] = this.page
      data['keyword'] = this.searchValue
    }
    this.http.getlmsCalculationList(data).subscribe((res :any)=>{
      if(res?.success){
        this.tableData = res?.data;
        this.total_count = res?.total_count;
        this.api_loader['listLoader'] = false
        
      } else{
        this.api_loader['listLoader']=false;
      }
    },(err:any)=>{
  
       this.api_loader['listLoader']=false;
       return;
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.lmsCalculationList();
  }

}
