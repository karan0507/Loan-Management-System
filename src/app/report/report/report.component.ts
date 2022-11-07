import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
export class ReportComponent implements OnInit {

  tableData:any = [''];
  total_count: any = 3;
  page: any = 1
  globalPageSize: any = 30;
  searchValue: any;
  api_loader={
    'listLoader':false
  }
  constructor(public global: GlobalServicesService, private http: HttpService,private message: NzMessageService) { }

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = 30;

    
  }

  getReportList(tableFilter?){
    this.api_loader['listLoader'] = true;
    var data = new FormData();
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data.append('page', this.page)
      data.append('limit', this.globalPageSize)
    }

    if (this.searchValue) {
      this.page = 1;
      data.append('page', this.page)
      data.append('search_param', this.searchValue)
    }

    this.http.getReportList(data).subscribe((res:any)=>{
      if(res?.success){
        this.tableData = res?.data
        // this.total_count = res?.total_count;
        this.api_loader['listLoader'] = false;
      } else {
        this.api_loader['listLoader'] = false;
      }

    },
    (err) => {
      this.api_loader['listLoader'] = false;
      return;
    })
  }

  

  resetFilters() {
    this.searchValue = null;
    this.getReportList()
  }
}
