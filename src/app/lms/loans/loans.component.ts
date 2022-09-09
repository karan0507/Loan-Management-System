import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-loans',
  templateUrl: './loans.component.html',
  styleUrls: ['./loans.component.css']
})
export class LoansComponent implements OnInit {

  loansList: any = []
  status: any
  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  isSchemeModalOpen:boolean=false;
  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  //  Table attributes
  page: any = 1
  globalPageSize: any = 30;
  total_count: any
  searchValue: any


  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getLoansList()
  }

  getLoansList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['search'] = this.searchValue
    }
    if (this.status) {
      data['status'] = this.status
    }

    this.http.getLMSLoansList(data).subscribe((res: any) => {
      if (res?.success) {
        this.loansList = res?.data?.results
        this.total_count = res?.data?.total_count
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.status = null;
    this.page = 1;
  }

  //modal
  deleteModalOpen: boolean = false;
}
