import { Component, OnInit } from '@angular/core';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-scheme-list',
  templateUrl: './scheme-list.component.html',
  styleUrls: ['./scheme-list.component.css']
})
export class SchemeListComponent implements OnInit {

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
  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService,) { }
  //modal
  isModalOpen: boolean = false; 
  switchValue: boolean = false;
  isCountModalOpen: boolean = false;
 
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
  schemeList: any = [];
  globalBranchData: any;
  //search
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    // this.getSchemeList();
    this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        console.log('res', res)
        this.globalBranchData = res;
        this.getSchemeList();
      }
      else if(res == 0 || res == ''){
        this.globalBranchData = null
        this.getSchemeList();
      }
    })
  }

  getSchemeList(tableFilter?) {
    this.api_call_loader['listLoader'] = true;
    let data = {}
    if (this.globalBranchData) {
      data['branch'] = this.globalBranchData;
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
    if (this.searchValue) {
      data['page'] = 1
      data['keyword'] = this.searchValue;
    }

    if (this.dateFilterValues && (this.dateFilterValues[0])) {
      let start_date = this.formatDate(this.dateFilterValues[0]);
      let end_date = this.formatDate(this.dateFilterValues[1]);
      data['start_date'] = start_date;
      data['end_date'] = end_date;
    }

    if (this.status) {
      data['page'] = 1;
      data['status_id'] = this.status;
    }

    this.http.getSchemesList(data).subscribe((res: any) => {
      if (res?.success) {
        this.schemeList = res?.data?.results
        this.total_count = res?.data?.total_count
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  // reset all filters
  schemeId:number;
  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.getSchemeList();
  }

  //status toggle
   openAcDcModal(id: number) {
    this.schemeId = id;
    this.isModalOpen = true;
  }
  closeAcDcModal() {
    this.schemeId = null;
    this.isModalOpen = false;
  }
  onMakeActiveInactive() {
    this.http.makeSchemeAcitiveInactive(this.schemeId).subscribe(res => {
      if (res?.success) {
        this.isModalOpen = false;
        this.schemeId = null;
        this.message.success(res?.message);
        this.getSchemeList();
      } else {
        this.message.error(res?.message);
      }

    })
  }

  //date filter
  dateFilterValues: any;

  formatDate(date) {
    var d = new Date(date),
      month = '' + (d.getMonth() + 1),
      day = '' + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2)
      month = '0' + month;
    if (day.length < 2)
      day = '0' + day;

    return [year, month, day].join('-');
  }

  //filter by
  status: any;

  countDataList:any[];
  openCountModal(index){
    this.isCountModalOpen=true;
      this.countDataList=this.schemeList[index].lenders_assigned;
  }

  searchText
}
