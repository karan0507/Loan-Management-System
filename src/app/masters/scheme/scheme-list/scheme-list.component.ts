import { Component, OnInit } from '@angular/core';
import { differenceInCalendarDays } from 'date-fns';
import * as FileSaver from 'file-saver';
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
  schemeLogs : any = []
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
  searchText : any;
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    // this.getSchemeList();
    this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getSchemeList();
      }
      else if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getSchemeList();
      }
    })
  }

  isExportLoading : boolean = false
  getSchemeList(tableFilter?, type?) {
   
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
      let start_date = moment(this.dateFilterValues[0]).format("YYYY-MM-DD");
      let end_date = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
      data['start_date'] = start_date;
      data['end_date'] = end_date;
    }

    if (this.status) {
      data['page'] = 1;
      data['status_id'] = this.status;
    }
    if (type == 'exportScheme') {
      data['export_excel'] = 'True'
      this.isExportLoading = true
    }else{
      this.api_call_loader['listLoader'] = true;
    }
    this.http.getSchemesList(data).subscribe((res: any) => {
      if (res?.success) {
        if(type == 'exportScheme'){
          FileSaver.saveAs(res.data, 'Scheme.csv');
          this.message.success('Scheme Data exported Successfully');
          this.isExportLoading = false
         }else{
          this.schemeList = res?.data?.results
          this.total_count = res?.data?.total_count
          this.api_call_loader['listLoader'] = false
         }
        
      } else {
        this.message.error(res?.message)
        this.isExportLoading = false
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  // reset all filters
  schemeId: number;
  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.getSchemeList();
  }


  //date filter
  dateFilterValues: any;

  //filter by
  status: any;

  countDataList: any[];
  openCountModal(index) {
    this.isCountModalOpen = true;
    this.countDataList = this.schemeList[index].lenders_assigned;
  }
  
  openRemarks(data){
    if(data?.length > 0){
      this.isModalOpen = true
    }else{return}
    this.schemeLogs = data
  }
}
