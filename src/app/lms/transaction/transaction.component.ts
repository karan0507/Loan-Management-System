import { Component, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
// import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import * as moment from 'moment';
import { ActivatedRoute, Router } from '@angular/router';



@Component({
  selector: 'app-transaction',
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.css']
})
export class TransactionComponent implements OnInit {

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
tableData=[
  {
    "user_details" : {
      "name" : "Rahul",
      "contact_no" : "9835258210"
    },
    "firm_name" : "Tanishq",
     "transaction_id" : "16516641",
    //  "transaction_status" : "Shambhu",
     "transaction_type" : "Expense Speed",
     "manual_upload" : false,
    //  "details" : "",
     "transaction_date":"May 18, 2022, 12:45:51 PM",
     "amount_paid" : "25000",
     "reason" :"N/A",
     "status" :"Success"

  },
  {
    "user_details" : {
      "name" : "Rahul",
      "contact_no" : "9835258210"
    },
    "firm_name" : "Tanishq",
     "transaction_id" : "16516641",
    //  "transaction_status" : "Shambhu",
     "transaction_type" : "Expense Speed",
     "manual_upload" : false,
    //  "details" : "",
     "transaction_date":"May 18, 2022, 12:45:51 PM",
     "amount_paid" : "50000",
     "reason" :"N/A",
     "status" :"Success"

  },
 
]
total_count=this.tableData.length;
api_loader={
  'listLoader':false
}
searchValue: any;
status:any;

page: any ;
globalPageSize: any ;

  constructor(public global: GlobalServicesService,private http: HttpService,private ac_route: ActivatedRoute,private router : Router) { }
  //modal
  isModalOpen: boolean = false;
  isDeleteTransaction: boolean = false;
  isApproveTransaction: boolean = false;
  dateFilterValues : any;
  selectedIndex = 0;

  tableRadio:string='all';

  ngOnInit(): void {
    this.page=1;
    this.globalPageSize=30;
    this.getTransactionList();
    this.ac_route.queryParams.subscribe((params: any) => {
      if(params['tabSection']){
          this.selectedIndex = params['tabSection']
      }else{
          this.selectedIndex = 0
      }
  });
  }

  getTransactionList(tableFilter?){
    this.api_loader['listLoader'] = true;
    let data = new FormData();
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data.append('page',this.page)
      data.append('limit',this.globalPageSize)
    }
    else {
      data.append('page',this.page)
      data.append('limit',this.globalPageSize)
    }
    if (this.dateFilterValues?.length > 0) {
      data.append('from_date',moment(this.dateFilterValues[0]).format("YYYY-MM-DD"))
      data.append('to_date',moment(this.dateFilterValues[1]).format("YYYY-MM-DD"))
    }
    if (this.searchValue) {
      this.page = 1;
      data.append('page',this.page)
      data.append('keyword',this.searchValue)
    }
   this.http.getTransactionList(data).subscribe((res:any)=>{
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

  handleCancel() {
    this.isModalOpen = false
    this.isDeleteTransaction = false;
    this.isApproveTransaction = false;
  }

  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.getTransactionList();
  }

  viewDistTabs = [
    { id: 1, name: 'All' },
    { id: 2, name: 'Credit' },
    { id: 3, name: 'Debit' },
    {id:4,name:'credit-in progress'},
    {id:5,name:'Debit-in progress'}
    ];
    onTabChange(tab){
      this.selectedIndex = tab;
      this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.selectedIndex } }); 
  }
    
}
