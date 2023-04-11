import { Component, OnInit } from '@angular/core';
import * as FileSaver from 'file-saver';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { type } from 'os';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent implements OnInit {
  searchValue: any;
  api_call_loader = { 'tableLoader': false, 'btnLoader': false }
  page = 1
  globalPageSize = 30;
  total_count : any
  feedBackList : any = []
  constructor(private http: HttpService, private message: NzMessageService) { }

  ngOnInit(): void {
    this.getFeedbackList()
  }

  getFeedbackList(tableFilter?) {
    let data = {}

    if (this.searchValue) {
      this.page = 1
      data['keyword'] = this.searchValue;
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
    this.api_call_loader['tableLoader'] = true;
    this.http.getFeedbackList(data).subscribe((res: any) => {
      if (res?.success) {
        this.feedBackList = res?.data
        this.total_count = res?.data?.total_count
        this.api_call_loader['tableLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['tableLoader'] = false
      }
    })
  }
  resetFilters(){
    this.searchValue = '';
    this.page = 1;
    this.globalPageSize = 30
  }
}
