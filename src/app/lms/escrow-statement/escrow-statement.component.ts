import { Component, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import * as moment from 'moment';


@Component({
  selector: 'app-escrow-statement',
  templateUrl: './escrow-statement.component.html',
  styleUrls: ['./escrow-statement.component.css']
})
export class EscrowStatementComponent implements OnInit {

  api_loader={
    'listLoader':false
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
  searchValue:any;
  status:any;
  dateFilterValues:any;
  // tableData = [
  //   {
  //   "userId":"rirani",
  //   "jobTitleName":"Developer",
  //   "firstName":"Romin",
  //   "lastName":"Irani",
  //   "preferredFullName":"Romin Irani",
  //   "employeeCode":"E1",
  //   "region":"CA",
  //   "phoneNumber":"408-1234567",
  //   "emailAddress":"romin.k.irani@gmail.com"
  //   },
  // ]
  tableData=[{
    "transaction_date":"May 18, 2022, 12:45:51 PM",
    "type" : "DR",
    "amount" : "5000",
    "transaction_id":"16516641",
    "loan_id" : "L-00001",
    "remarks" :"UPI/054151/ICICI",
    "cheque_no" :"0351-5894ll",
    "balance" : "500000",
    "value_date":"02-02-2020"
  },
  {
    "transaction_date":"May 18, 2022, 12:45:51 PM",
    "type" : "DR",
    "amount" : "5000",
    "transaction_id":"16516641",
    "loan_id" : "L-00001",
    "remarks" :"UPI/054151/ICICI",
    "cheque_no" :"0351-5894ll",
    "balance" : "500000",
    "value_date":"02-02-2020"
  },
]
total_count = this.tableData.length;
page:any;
globalPageSize: any ;

  constructor(public global: GlobalServicesService,private http : HttpService) { }

  ngOnInit(): void {
    this.page=1;
    this.globalPageSize=30;
    this.getEsrowStatement();
  }

  getEsrowStatement(tableFilter?){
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
   this.http.getEscrowStatementList(data).subscribe((res:any)=>{
    if(res?.success){
      this.tableData = []
      this.api_loader['listLoader'] = false;
      this.tableData = res?.data?.results
    } else{
      this.api_loader['listLoader']=false;
    }
   },(err)=>{
      this.api_loader['listLoader']=false;
      return;
   })
  }

  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.getEsrowStatement();
  }

}
