import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-parent-lender',
  templateUrl: './parent-lender.component.html',
  styleUrls: ['./parent-lender.component.css']
})
export class ParentLenderComponent implements OnInit {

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
  constructor(private http: HttpService, private message: NzMessageService) { }

  isOkLoading: boolean = false;

  // loader
  api_call_loader = {
    'listLoader': false,
    'button': false
  }

  //  Table attributes
  page: any = 1;
  globalPageSize: any = '30';
  total_count: any
  searchValue: any
  lendersList: any = [];

  //search
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getLendersList();
  }

  getLendersList(tableFilter?) {
    this.api_call_loader['listLoader'] = true;
    let data = {}
    if (this.searchValue) {
      this.page = 1
      data['keyword'] = this.searchValue;
    }

    if (this.dateFilterValues && (this.dateFilterValues[0])) {
      let start_date = moment(this.dateFilterValues[0]).format("YYYY-MM-DD");
      let end_date = moment(this.dateFilterValues[1]).format("YYYY-MM-DD");
      this.page = 1
      data['start_date'] = start_date;
      data['end_date'] = end_date;
    }

    if (this.filterByValue) {
      this.page = 1
      data['status'] = this.filterByValue;
    }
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
   
    this.lendersList = []
    this.http.getParentLendersList(data).subscribe((res: any) => {
      if (res?.success) {
        this.lendersList = res?.data?.results
        this.total_count = res?.data?.total_count
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  // reset all filters
  resetFilters() {
    this.page =1;
    this.globalPageSize = 30
    this.searchValue = null;
    this.dateFilterValues = null;
    this.filterByValue = null;
    this.getLendersList();
  }
 

  //date filter
  dateFilterValues: any;
  
  //filter by
  filterByValue: any;

}
