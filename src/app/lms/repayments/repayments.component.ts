import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import * as moment from 'moment';

@Component({
  selector: 'app-repayments',
  templateUrl: './repayments.component.html',
  styleUrls: ['./repayments.component.css']
})
export class RepaymentsComponent implements OnInit {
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

api_loader={
  'listLoader':false
}
  isModalOpen: boolean = false;
  isDeleteRepayment: boolean = false;
  isAddRepayment: boolean = false;
  page: any = 1
  globalPageSize: any = 30;
  total_count: any = 3
  searchValue: any
  dateFilterValues:any;
  status:any;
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
      "repayment_type": "Cash",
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
      "repayment_type": "QR Code",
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
      "repayment_type": "Manual Entry",
      "pay_status": "Approved"
    },
  ]
  constructor(public global: GlobalServicesService, private http: HttpService,private message: NzMessageService) { }

  ngOnInit(): void {
    this.getRepaymentsList()
  }

  getRepaymentsList(tableFilter?){
    this.api_loader['listLoader'] = true;
    let data = {}
    data['page']=''
    data['limit'] = '';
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
    if (this.searchValue) {
      this.page = 1;
      data['page'] = this.page
      data['keyword'] = this.searchValue
    }
    if (this.dateFilterValues?.length > 0) {
      data['from_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['to_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }

    this.http.getRepaymentsList(data).subscribe((res:any)=>{
      if(res?.success){
        this.tableData = []
        this.api_loader['listLoader'] = false;
        this.tableData = res?.data?.results
      }else{
        this.api_loader['listLoader'] = false;
      }
    },(err:any)=>{
      this.api_loader['listLoader']=false;
      return;
    })
  }

  handleCancel() {
    this.isModalOpen = false
    this.isDeleteRepayment = false;
    this.isAddRepayment = false;
  }
  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.getRepaymentsList();
  }

}
