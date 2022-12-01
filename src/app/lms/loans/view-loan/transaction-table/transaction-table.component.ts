import { Component, Input, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
// import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-transaction-table',
  templateUrl: './transaction-table.component.html',
  styleUrls: ['./transaction-table.component.css']
})
export class TransactionTableComponent implements OnInit {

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

  tableData: any = []
  total_count: any;
  api_loader = {
    'listLoader': false
  }
  searchValue: any;
  status: any;

  page: any;
  globalPageSize: any;
  currPayStatus: any = null;
  @Input() loanId:any;
  @Input() customerId:any;
  @Input() isTabCall:boolean;
  constructor(public global: GlobalServicesService, private http: HttpService, private ac_route: ActivatedRoute, private router: Router) { }
  //modal
  isModalOpen: boolean = false;
  dateFilterValues: any;
  selectedIndex: number;
  currTransactionType : any = null;
  tableRadio: string = 'all';

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = 30;
    if(this.isTabCall){
      this.getTransactionList();
    }else{
      this.getTransactionList();
    }
    
  }


  getTransactionList(tableFilter?) {
    this.api_loader['listLoader'] = true;
    var data = {}
    var form = new FormData()
    if(this.loanId){
      data['page'] = 1
      data['loan_request_id'] = this.loanId;
    }
    if (this.searchValue) {
      data['page'] = 1
      data['keyword'] = this.searchValue
    }
    if (this.dateFilterValues && (this.dateFilterValues[0])) {
      data['page'] = 1
      data['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD");
      data['end_date']  = moment(this.dateFilterValues[1]).format("YYYY-MM-DD");
     
    }
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit']= this.globalPageSize
    }
    else {
      data['page'] = this.page
      data['limit']= this.globalPageSize
    }
  
    this.http.viewLMSLoanTransaction(data).subscribe((res: any) => {
      if (res?.success) {
        this.tableData = res?.data?.results
        this.total_count = res?.data?.total_count;
        this.api_loader['listLoader'] = false;
        // console.log(this.tableData);

      } else {
        this.api_loader['listLoader'] = false;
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
    this.status = null;
    this.currTransactionType = null
    this.currPayStatus = null;
    this.getTransactionList();
  }

}
