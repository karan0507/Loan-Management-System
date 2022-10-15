import { Component, OnInit } from '@angular/core';
import { HttpService } from '../../shared/services/http.service';
import * as moment from 'moment';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';

@Component({
  selector: 'app-cash-remittance',
  templateUrl: './cash-remittance.component.html',
  styleUrls: ['./cash-remittance.component.css']
})
export class CashRemittanceComponent implements OnInit {

searchValue:any;
page:any;
globalPageSize: any ;
status:string='pending';

  api_loader ={
    "listLoader":false
  }
  total_count=1;
  tableData=[{
    "distributor":"Tanishque",
    "amount" : "50000",
    "date_time":"May 12,2022 6.05 PM/Rohan",
    "transaction_id":"15616641",
    "no_of_loans": "2",
    "status":"approved",
    "remarks":"see remarks"
  },{
  "distributor":"Tanishque",
  "amount" : "50000",
  "date_time":"May 12,2022 6.05 PM/Rohan",
  "transaction_id":"123589",
  "no_of_loans": "2",
  "status":"approved",
  "remarks":"see remarks"},
  {
    "distributor":"Tanishque",
    "amount" : "50000",
    "date_time":"May 12,2022 6.05 PM/Rohan",
    "transaction_id":"1125687",
    "no_of_loans": "2",
    "status":"approved",
    "remarks":"see remarks"},
    {
      "distributor":"Tanishque",
      "amount" : "50000",
      "date_time":"May 12,2022 6.05 PM/Rohan",
      "transaction_id":"124667",
      "no_of_loans": "2",
      "status":"approved",
      "remarks":"see remarks"}]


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

constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

  ngOnInit(): void {
    this.page=1;
    this.globalPageSize=30;
    this.getCashRemittanceList();
  }
   getCashRemittanceList(tableFilter?){
    // this.total_count=this.tableData.length;
    this.api_loader["listLoader"]=true;
    let data = new FormData();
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
    if (this.dateFilterValues?.length > 0) {
      data.append('from_date', moment(this.dateFilterValues[0]).format("YYYY-MM-DD"))
      data.append('to_date', moment(this.dateFilterValues[1]).format("YYYY-MM-DD"))
    }
    if (this.searchValue) {
      this.page = 1;
      data.append('page', this.page)
      data.append('search_param', this.searchValue)
    }
    this.http.getCashRemittanceList(data).subscribe((res:any)=>{
      if(res?.success){
        this.tableData=[];
        this.tableData=res?.data;
        this.api_loader["listLoader"]=false;
      }else{
        this.api_loader["listLoader"]=false;
      }
    },(err)=>{
      this.api_loader["listLoader"]=false;
      return;
    })
   }
   resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.getCashRemittanceList();
  }

//////MODAl-approve///
approveModal:boolean=false;
rejectModal:boolean=false;
loansModal:boolean=false;
remarksModal:boolean = false;
remarks="lorem ipsum dollar emit tret hloren hio lorem "
loanData=[
  {"loan_id" : "L-00021",
   "amount" : "20000"
},
{
  "loan_id" : "L-00031",
    "amount" : "30000"
}
]
handleCancel(){
  this.approveModal=false;
  this.rejectModal=false;
  this.loansModal=false;
  this.remarksModal=false;
}

}
