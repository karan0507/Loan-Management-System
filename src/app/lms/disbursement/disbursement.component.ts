import { Component, OnInit } from '@angular/core';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import * as moment from 'moment';


@Component({
  selector: 'app-disbursement',
  templateUrl: './disbursement.component.html',
  styleUrls: ['./disbursement.component.css']
})
export class DisbursementComponent implements OnInit {
  dateFilterValues:any;
  selectedIndex = 0;
  searchValue:any;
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
   tableData=[
    {
        "userId" : 1,
        "filename" : "FileName1",
        "date" : "Dec 20, 2022 2:00 PM",
         "added_by" : "Rohan"

   },
   {
    "userId" : 2,
    "filename" : "FileName1",
    "date" : "Dec 20, 2022 2:00 PM",
     "added_by" : "Rahul"
   },
   {
    "userId" : 3,
    "filename" : "FileName1",
    "date" : "Dec 20, 2022 2:00 PM",
     "added_by" : "Rishikesh"
   }
  ]
  total_count = this.tableData.length;
  status:string='All';
  page:any;
  globalPageSize: any ;

  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  ngOnInit(): void {
    this.page=1;
    this.globalPageSize=30;
    this.getDisbursment();
  }

  getDisbursment(tableFilter?){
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
  this.http.getDisbursementList(data).subscribe((res:any)=>{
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
    this.getDisbursment();
  }

}
