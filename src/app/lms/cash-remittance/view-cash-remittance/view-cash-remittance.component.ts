import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/shared/services/http.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';


@Component({
  selector: 'app-view-cash-remittance',
  templateUrl: './view-cash-remittance.component.html',
  styleUrls: ['./view-cash-remittance.component.css']
})
export class ViewCashRemittanceComponent implements OnInit {


  viewCashRemittanceData=[{
    "customer_name" : "Rahul",
    "loan_id" : "123548",
    "principle_amount" : "50000",
    "outstanding_amount":"50000",
    "due_date":"Dec 20,2022",
    "amount_paid":"50000",
    "branch_name":"pune",
    "repayment_type":"cash"
  }]

  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

  ngOnInit(): void {
    this.page=1;
    this.globalPageSize=30;
     this.getViewCashRemittanceList();
  }
  searchValue:any;
  dateFilterValues:any;
  status:any;
  total_count=1;
  page:any;
  globalPageSize : any;

  api_loader ={
    "listLoader":false
  }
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

  getViewCashRemittanceList(tableFilter?){
   this.api_loader["listLoader"]=true;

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
    data['from_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD");
    data['to_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD");
  }
  if (this.searchValue) {
    this.page = 1;
    data['page'] = this.page
    data['keyword'] = this.searchValue
  }

  this.http.getViewCashRemittanceList(data).subscribe((res:any)=>{
    if(res?.success){

    }else{
      this.api_loader["listLoader"]=false;
    }
  },(err)=>{
    this.api_loader["listLoader"]=false;
  })

  }
  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.getViewCashRemittanceList();
  }

}
